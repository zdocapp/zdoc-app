import {
  createAutoReviewIssue,
  dispatchOnboardWorkflow,
  findExistingOpenReviewIssue,
  inspectGithubRepo,
} from "./github";
import {
  CREATING_ISSUE_STALE_SEC,
  DEFAULT_DAILY_AUTO_CAP,
  DEFAULT_DAILY_ISSUE_CAP,
  DEFAULT_MIN_AUTO_STARS,
  DEFAULT_OWNER_DAILY_ISSUES,
  DONE_DEPLOY_GRACE_SEC,
  MAX_ONBOARD_ATTEMPTS,
  NEGATIVE_CACHE_TTL_SEC,
  OWNER_WINDOW_SEC,
  PROCESSING_STALE_SEC,
  REDISPATCH_STALE_SEC,
  buildIssueHtmlUrl,
  buildSubmitIssueUrl,
  parseIssueNumber,
  parsePositiveInt,
  utcDateString,
  type GithubInspection,
  type OnboardEnv,
  type OnboardOutcome,
  type OnboardQueueRow,
} from "./utils";

async function consumeQuotaKey(db: D1Database, key: string, cap: number): Promise<boolean> {
  await db.prepare("INSERT OR IGNORE INTO onboard_daily_quota (date, count) VALUES (?, 0)").bind(key).run();
  const updateRes = await db
    .prepare("UPDATE onboard_daily_quota SET count = count + 1 WHERE date = ? AND count < ?")
    .bind(key, cap)
    .run();
  return (updateRes.meta?.changes ?? 0) > 0;
}

async function releaseQuotaKey(db: D1Database, key: string): Promise<void> {
  try {
    await db
      .prepare("UPDATE onboard_daily_quota SET count = CASE WHEN count > 0 THEN count - 1 ELSE 0 END WHERE date = ?")
      .bind(key)
      .run();
  } catch {
    // Non-fatal rollback
  }
}

async function ensureAutoReviewIssue(
  db: D1Database,
  inspection: GithubInspection,
  triggerReason: string,
  token: string,
  nowSec: number,
  dailyIssueCap: number,
  ownerDailyLimit: number,
  allowTakeoverQueued = false,
): Promise<OnboardOutcome> {
  const canonicalKey = inspection.canonicalSlug.toLowerCase();

  // 1. Check D1 for an already-created issue for the canonical slug
  const existingCanonical = await db
    .prepare("SELECT canonical_slug, status, stars, reason FROM onboard_queue WHERE slug = ?")
    .bind(canonicalKey)
    .first<Pick<OnboardQueueRow, "canonical_slug" | "status" | "stars" | "reason">>();

  if (existingCanonical?.status === "issue_created") {
    const existingNum = parseIssueNumber(existingCanonical.reason);
    if (existingNum) {
      return {
        kind: "issue_created",
        canonicalSlug: existingCanonical.canonical_slug,
        stars: inspection.stars,
        issueNumber: existingNum,
        issueUrl: buildIssueHtmlUrl(existingNum),
        reason: triggerReason,
      };
    }
  }

  // 2. Check GitHub open repo-request issues to avoid duplicate submissions
  const existingGhIssue = await findExistingOpenReviewIssue(inspection.canonicalSlug, token);
  if (existingGhIssue) {
    const recordedCreatedAt = existingGhIssue.createdAtSec ?? nowSec;
    await db
      .prepare(
        `INSERT INTO onboard_queue (slug, canonical_slug, status, stars, reason, attempts, created_at, updated_at)
         VALUES (?, ?, 'issue_created', ?, ?, 1, ?, ?)
         ON CONFLICT(slug) DO UPDATE SET
           canonical_slug = excluded.canonical_slug,
           status = 'issue_created',
           stars = excluded.stars,
           reason = excluded.reason,
           created_at = CASE WHEN onboard_queue.status = 'issue_created' THEN onboard_queue.created_at ELSE excluded.created_at END,
           updated_at = excluded.updated_at`,
      )
      .bind(canonicalKey, inspection.canonicalSlug, inspection.stars, `issue:${existingGhIssue.number}`, recordedCreatedAt, nowSec)
      .run();

    return {
      kind: "issue_created",
      canonicalSlug: inspection.canonicalSlug,
      stars: inspection.stars,
      issueNumber: existingGhIssue.number,
      issueUrl: existingGhIssue.htmlUrl,
      reason: triggerReason,
    };
  }

  // 3. Per-owner 24h auto-issue limit (zero schema change using exact prefix match on slug)
  const ownerPrefix = `${inspection.canonicalOwner.toLowerCase()}/`;
  const ownerWindowStart = nowSec - OWNER_WINDOW_SEC;
  const ownerCountRow = await db
    .prepare(
      `SELECT COUNT(*) AS cnt FROM onboard_queue
       WHERE substr(slug, 1, ?) = ? AND status = 'issue_created' AND created_at >= ?`,
    )
    .bind(ownerPrefix.length, ownerPrefix, ownerWindowStart)
    .first<{ cnt: number }>();

  if ((ownerCountRow?.cnt ?? 0) >= ownerDailyLimit) {
    return {
      kind: "manual_fallback",
      canonicalSlug: inspection.canonicalSlug,
      stars: inspection.stars,
      issueUrl: buildSubmitIssueUrl(inspection.canonicalSlug, inspection.stars),
      reason: `Owner auto-submission limit (${ownerDailyLimit}/24h) reached; please submit directly via GitHub Issue.`,
    };
  }

  // 4. Atomically acquire a short-lived D1 lock so concurrent requests never create duplicate Issues
  const lockStaleCutoff = nowSec - CREATING_ISSUE_STALE_SEC;
  const blockedStatusesSql = allowTakeoverQueued
    ? "('issue_created', 'creating_issue')"
    : "('queued', 'processing', 'issue_created', 'creating_issue')";
  const lockRes = await db
    .prepare(
      `INSERT INTO onboard_queue (slug, canonical_slug, status, stars, reason, attempts, created_at, updated_at)
       VALUES (?, ?, 'creating_issue', ?, '', 1, ?, ?)
       ON CONFLICT(slug) DO UPDATE SET
         canonical_slug = excluded.canonical_slug,
         status = 'creating_issue',
         stars = excluded.stars,
         updated_at = excluded.updated_at
       WHERE onboard_queue.status NOT IN ${blockedStatusesSql}
          OR (onboard_queue.status = 'creating_issue' AND onboard_queue.updated_at < ?)`,
    )
    .bind(canonicalKey, inspection.canonicalSlug, inspection.stars, nowSec, nowSec, lockStaleCutoff)
    .run();

  if ((lockRes.meta?.changes ?? 0) === 0) {
    // Another concurrent request owns the lock or already created the Issue; wait briefly and re-read
    await new Promise((resolve) => setTimeout(resolve, 700));
    const latest = await db
      .prepare("SELECT canonical_slug, status, stars, reason FROM onboard_queue WHERE slug = ?")
      .bind(canonicalKey)
      .first<Pick<OnboardQueueRow, "canonical_slug" | "status" | "stars" | "reason">>();
    if (latest?.status === "issue_created") {
      const existingNum = parseIssueNumber(latest.reason);
      if (existingNum) {
        return {
          kind: "issue_created",
          canonicalSlug: latest.canonical_slug,
          stars: latest.stars,
          issueNumber: existingNum,
          issueUrl: buildIssueHtmlUrl(existingNum),
          reason: triggerReason,
        };
      }
    }
    if (!allowTakeoverQueued && (latest?.status === "queued" || latest?.status === "processing")) {
      return { kind: latest.status, canonicalSlug: latest.canonical_slug, stars: latest.stars };
    }
    return {
      kind: "api_error",
      canonicalSlug: inspection.canonicalSlug,
      reason: "Submission is already in progress; please retry in a few seconds.",
    };
  }

  // 5. Global daily auto-issue cap (reuses onboard_daily_quota with 'issue:YYYY-MM-DD' key)
  const issueQuotaKey = `issue:${utcDateString()}`;
  const hasIssueQuota = await consumeQuotaKey(db, issueQuotaKey, dailyIssueCap);
  if (!hasIssueQuota) {
    await db
      .prepare("UPDATE onboard_queue SET status = 'failed', reason = 'daily issue cap reached', updated_at = ? WHERE slug = ? AND status = 'creating_issue'")
      .bind(nowSec, canonicalKey)
      .run();
    return {
      kind: "manual_fallback",
      canonicalSlug: inspection.canonicalSlug,
      stars: inspection.stars,
      issueUrl: buildSubmitIssueUrl(inspection.canonicalSlug, inspection.stars),
      reason: `Daily auto-submission capacity (${dailyIssueCap}/day) reached; please submit directly via GitHub Issue.`,
    };
  }

  // 6. Create the GitHub Issue automatically
  const created = await createAutoReviewIssue(inspection, token);
  if (!created) {
    await releaseQuotaKey(db, issueQuotaKey);
    await db
      .prepare("UPDATE onboard_queue SET status = 'failed', reason = 'issue creation failed', updated_at = ? WHERE slug = ? AND status = 'creating_issue'")
      .bind(nowSec, canonicalKey)
      .run();
    return {
      kind: "manual_fallback",
      canonicalSlug: inspection.canonicalSlug,
      stars: inspection.stars,
      issueUrl: buildSubmitIssueUrl(inspection.canonicalSlug, inspection.stars),
      reason: "Automatic issue submission is temporarily unavailable; please submit via the pre-filled GitHub Issue link.",
    };
  }

  await db
    .prepare(
      `UPDATE onboard_queue
       SET canonical_slug = ?, status = 'issue_created', stars = ?, reason = ?, created_at = ?, updated_at = ?
       WHERE slug = ?`,
    )
    .bind(inspection.canonicalSlug, inspection.stars, `issue:${created.number}`, nowSec, nowSec, canonicalKey)
    .run();

  return {
    kind: "issue_created",
    canonicalSlug: inspection.canonicalSlug,
    stars: inspection.stars,
    issueNumber: created.number,
    issueUrl: created.htmlUrl,
    reason: triggerReason,
  };
}

/**
 * Core link verification, optional instant auto-onboarding, and automatic review Issue creation.
 * Shared by both POST /api/activate and GET /{locale}/{owner}/{repo}.
 */
export async function evaluateAndTriggerOnboard(
  owner: string,
  repo: string,
  forceRetry: boolean,
  env: OnboardEnv,
  ctx: ExecutionContext,
  resolveCanonicalRepo: (slug: string) => Promise<string | null>,
): Promise<OnboardOutcome> {
  const fallbackSlug = `${owner}/${repo}`;
  if (!env.DB || !env.GITHUB_DISPATCH_TOKEN?.trim()) {
    return { kind: "api_error", canonicalSlug: fallbackSlug, reason: "Onboarding service is not configured" };
  }

  const minAutoStars = parsePositiveInt(env.ONBOARD_MIN_STARS, DEFAULT_MIN_AUTO_STARS, 0);
  const dailyCap = parsePositiveInt(env.ONBOARD_DAILY_CAP, DEFAULT_DAILY_AUTO_CAP, 0);
  const instantAutoEnabled = dailyCap > 0;
  const dailyIssueCap = parsePositiveInt(env.ONBOARD_DAILY_ISSUE_CAP, DEFAULT_DAILY_ISSUE_CAP, 1);
  const ownerDailyLimit = parsePositiveInt(env.ONBOARD_OWNER_DAILY_ISSUES, DEFAULT_OWNER_DAILY_ISSUES, 1);

  const slugKey = fallbackSlug.toLowerCase();
  const nowSec = Math.floor(Date.now() / 1000);
  const token = env.GITHUB_DISPATCH_TOKEN.trim();

  try {
    const existing = await env.DB.prepare("SELECT * FROM onboard_queue WHERE slug = ?")
      .bind(slugKey)
      .first<OnboardQueueRow>();

    if (existing) {
      if (existing.status === "done") {
        const indexed = await resolveCanonicalRepo(existing.canonical_slug);
        if (indexed) {
          return { kind: "ready", canonicalSlug: indexed };
        }
        if (nowSec - existing.updated_at < DONE_DEPLOY_GRACE_SEC) {
          return { kind: "processing", canonicalSlug: existing.canonical_slug, stars: existing.stars };
        }
        if (!forceRetry && existing.attempts >= MAX_ONBOARD_ATTEMPTS) {
          return {
            kind: "ineligible",
            canonicalSlug: existing.canonical_slug,
            stars: existing.stars,
            reason: existing.reason || "Onboarding completed previously; deployment pending",
          };
        }
      }

      if (instantAutoEnabled && existing.status === "queued") {
        if (nowSec - existing.updated_at >= REDISPATCH_STALE_SEC && existing.attempts <= MAX_ONBOARD_ATTEMPTS) {
          ctx.waitUntil(
            (async () => {
              await env.DB!.prepare("UPDATE onboard_queue SET updated_at = ? WHERE slug = ?").bind(nowSec, slugKey).run();
              await dispatchOnboardWorkflow(token);
            })(),
          );
        }
        return { kind: "queued", canonicalSlug: existing.canonical_slug, stars: existing.stars };
      }

      if (instantAutoEnabled && existing.status === "processing" && nowSec - existing.updated_at < PROCESSING_STALE_SEC) {
        return { kind: "processing", canonicalSlug: existing.canonical_slug, stars: existing.stars };
      }

      if (existing.status === "issue_created") {
        const issueNum = parseIssueNumber(existing.reason);
        if (issueNum) {
          return {
            kind: "issue_created",
            canonicalSlug: existing.canonical_slug,
            stars: existing.stars,
            issueNumber: issueNum,
            issueUrl: buildIssueHtmlUrl(issueNum),
            reason: "",
          };
        }
      }

      if (!forceRetry && nowSec - existing.updated_at < NEGATIVE_CACHE_TTL_SEC) {
        if (existing.status === "not_linked") {
          return { kind: "not_linked", canonicalSlug: existing.canonical_slug, stars: existing.stars, reason: existing.reason };
        }
        if (existing.status === "ineligible" || existing.status === "failed") {
          return { kind: "ineligible", canonicalSlug: existing.canonical_slug, stars: existing.stars, reason: existing.reason };
        }
      }
    }

    const inspection = await inspectGithubRepo(owner, repo, token, minAutoStars);
    if (inspection.status === "api_error") {
      return { kind: "api_error", canonicalSlug: inspection.canonicalSlug, reason: inspection.reason };
    }
    if (inspection.status === "not_found") {
      return { kind: "not_found", canonicalSlug: inspection.canonicalSlug, reason: inspection.reason };
    }

    // Re-check static index after GitHub resolves canonical owner/repo (catches historical renames/transfers)
    const indexedCanonical = await resolveCanonicalRepo(inspection.canonicalSlug);
    if (indexedCanonical) {
      if (slugKey !== indexedCanonical.toLowerCase()) {
        ctx.waitUntil(
          env.DB.prepare(
            `INSERT INTO onboard_queue (slug, canonical_slug, status, stars, reason, attempts, created_at, updated_at)
             VALUES (?, ?, 'done', ?, 'redirect', 0, ?, ?)
             ON CONFLICT(slug) DO UPDATE SET
               canonical_slug = excluded.canonical_slug,
               status = 'done',
               stars = excluded.stars,
               reason = 'redirect',
               updated_at = excluded.updated_at`,
          )
            .bind(slugKey, indexedCanonical, inspection.stars, nowSec, nowSec)
            .run()
            .catch(() => {}),
        );
      }
      return { kind: "ready", canonicalSlug: indexedCanonical };
    }

    if (inspection.status === "not_linked" || inspection.status === "ineligible") {
      await env.DB.prepare(
        `INSERT INTO onboard_queue (slug, canonical_slug, status, stars, reason, attempts, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, 0, ?, ?)
         ON CONFLICT(slug) DO UPDATE SET
           canonical_slug = excluded.canonical_slug,
           status = excluded.status,
           stars = excluded.stars,
           reason = excluded.reason,
           updated_at = excluded.updated_at`,
      )
        .bind(slugKey, inspection.canonicalSlug, inspection.status, inspection.stars, inspection.reason, nowSec, nowSec)
        .run();

      if (inspection.status === "not_linked") {
        return {
          kind: "not_linked",
          canonicalSlug: inspection.canonicalSlug,
          stars: inspection.stars,
          reason: inspection.reason,
        };
      }
      return {
        kind: "ineligible",
        canonicalSlug: inspection.canonicalSlug,
        stars: inspection.stars,
        reason: inspection.reason,
      };
    }

    const canonicalKey = inspection.canonicalSlug.toLowerCase();
    if (canonicalKey !== slugKey) {
      const existingCanonical = await env.DB.prepare("SELECT * FROM onboard_queue WHERE slug = ?")
        .bind(canonicalKey)
        .first<OnboardQueueRow>();
      if (instantAutoEnabled && existingCanonical?.status === "queued") {
        return { kind: "queued", canonicalSlug: existingCanonical.canonical_slug, stars: existingCanonical.stars };
      }
      if (instantAutoEnabled && existingCanonical?.status === "processing" && nowSec - existingCanonical.updated_at < PROCESSING_STALE_SEC) {
        return { kind: "processing", canonicalSlug: existingCanonical.canonical_slug, stars: existingCanonical.stars };
      }
      if (existingCanonical?.status === "done" && nowSec - existingCanonical.updated_at < DONE_DEPLOY_GRACE_SEC) {
        return { kind: "processing", canonicalSlug: existingCanonical.canonical_slug, stars: existingCanonical.stars };
      }
      if (existingCanonical?.status === "issue_created") {
        const issueNum = parseIssueNumber(existingCanonical.reason);
        if (issueNum) {
          return {
            kind: "issue_created",
            canonicalSlug: existingCanonical.canonical_slug,
            stars: existingCanonical.stars,
            issueNumber: issueNum,
            issueUrl: buildIssueHtmlUrl(issueNum),
            reason: "",
          };
        }
      }
    }

    // Channel A: 100★+ and README <= 80 KB -> Instant automatic translation (only when ONBOARD_DAILY_CAP > 0)
    if (instantAutoEnabled && inspection.status === "eligible_auto") {
      const staleProcessingCutoff = nowSec - PROCESSING_STALE_SEC;
      const staleDoneCutoff = nowSec - DONE_DEPLOY_GRACE_SEC;
      const enqueueRes = await env.DB.prepare(
        `INSERT INTO onboard_queue (slug, canonical_slug, status, stars, reason, attempts, created_at, updated_at)
         VALUES (?, ?, 'queued', ?, '', 1, ?, ?)
         ON CONFLICT(slug) DO UPDATE SET
           canonical_slug = excluded.canonical_slug,
           status = 'queued',
           stars = excluded.stars,
           reason = '',
           attempts = onboard_queue.attempts + 1,
           updated_at = excluded.updated_at
         WHERE (
             onboard_queue.status NOT IN ('queued', 'processing', 'done', 'issue_created', 'creating_issue')
             OR (onboard_queue.status = 'processing' AND onboard_queue.updated_at < ?)
             OR (onboard_queue.status = 'done' AND onboard_queue.updated_at < ?)
           )
           AND onboard_queue.attempts < ?`,
      )
        .bind(
          canonicalKey,
          inspection.canonicalSlug,
          inspection.stars,
          nowSec,
          nowSec,
          staleProcessingCutoff,
          staleDoneCutoff,
          MAX_ONBOARD_ATTEMPTS,
        )
        .run();

      if ((enqueueRes.meta?.changes ?? 0) === 0) {
        const latest = await env.DB.prepare("SELECT * FROM onboard_queue WHERE slug = ?")
          .bind(canonicalKey)
          .first<OnboardQueueRow>();
        if (latest) {
          if (latest.status === "queued" && latest.attempts <= MAX_ONBOARD_ATTEMPTS) {
            return { kind: "queued", canonicalSlug: latest.canonical_slug, stars: latest.stars };
          }
          if (latest.status === "processing" && nowSec - latest.updated_at < PROCESSING_STALE_SEC) {
            return { kind: "processing", canonicalSlug: latest.canonical_slug, stars: latest.stars };
          }
          if (latest.status === "done" && nowSec - latest.updated_at < DONE_DEPLOY_GRACE_SEC) {
            return { kind: "processing", canonicalSlug: latest.canonical_slug, stars: latest.stars };
          }
          if (latest.status === "issue_created") {
            const issueNum = parseIssueNumber(latest.reason);
            if (issueNum) {
              return {
                kind: "issue_created",
                canonicalSlug: latest.canonical_slug,
                stars: latest.stars,
                issueNumber: issueNum,
                issueUrl: buildIssueHtmlUrl(issueNum),
                reason: "",
              };
            }
          }
          if (latest.attempts >= MAX_ONBOARD_ATTEMPTS) {
            return ensureAutoReviewIssue(
              env.DB,
              inspection,
              `Automatic onboarding reached retry limit (${MAX_ONBOARD_ATTEMPTS} attempts)`,
              token,
              nowSec,
              dailyIssueCap,
              ownerDailyLimit,
            );
          }
        }
        return { kind: "queued", canonicalSlug: inspection.canonicalSlug, stars: inspection.stars };
      }

      const hasQuota = await consumeQuotaKey(env.DB, utcDateString(), dailyCap);
      if (hasQuota) {
        ctx.waitUntil(dispatchOnboardWorkflow(token));
        return { kind: "queued", canonicalSlug: inspection.canonicalSlug, stars: inspection.stars };
      }

      // Daily auto-onboard cap reached -> release queued lock and gracefully route to automatic review Issue
      await env.DB.prepare(
        `UPDATE onboard_queue
         SET status = 'failed',
             reason = 'daily cap reached',
             attempts = CASE WHEN attempts > 0 THEN attempts - 1 ELSE 0 END,
             updated_at = ?
         WHERE slug = ? AND status = 'queued'`,
      )
        .bind(nowSec, canonicalKey)
        .run();

      return ensureAutoReviewIssue(
        env.DB,
        inspection,
        `Daily instant auto-onboard cap (${dailyCap}/day) reached`,
        token,
        nowSec,
        dailyIssueCap,
        ownerDailyLimit,
      );
    }

    // Channel B: Automatic GitHub Issue creation for maintainer review (all repos when instant auto-onboard is off)
    const reviewReason =
      !instantAutoEnabled && inspection.status === "eligible_auto"
        ? "Queued for daily maintainer review"
        : inspection.reason;
    return ensureAutoReviewIssue(
      env.DB,
      inspection,
      reviewReason,
      token,
      nowSec,
      dailyIssueCap,
      ownerDailyLimit,
      !instantAutoEnabled,
    );
  } catch (err) {
    console.error("[onboard] Edge onboard error:", err);
    return {
      kind: "api_error",
      canonicalSlug: fallbackSlug,
      reason: err instanceof Error ? err.message : "Unexpected error",
    };
  }
}
