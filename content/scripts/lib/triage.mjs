/**
 * Triage commands for open `repo-request` GitHub Issues.
 * Enforces independent hard-check guardrails on all write actions.
 */

import {
  addIssueLabels,
  closeIssueAsCompleted,
  createIssueComment,
  fetchOpenRepoRequestIssueOrExit,
  getIssueLabelNames,
  ghRequest,
  hasLabel,
  inspectUpstreamRepo,
  listOpenIssuesByLabel,
  removeIssueLabelSafe,
} from "./github-client.mjs";
import {
  LABEL_APPROVED,
  LABEL_HUMAN_REVIEW,
  LABEL_NEEDS_INFO,
  LABEL_ONBOARD_FAILED,
  LABEL_REJECTED,
  LABEL_REQUEST,
  buildNeedsInfoComment,
  buildPublishedComment,
  buildRejectedComment,
  extractIssueNotes,
  extractSlugFromIssue,
} from "./issue-templates.mjs";
import {
  findRegistryEntry,
  hasCompleteLocalTranslations,
  readOriginMainRegistry,
  readPublishedMeta,
  readRegistry,
} from "./registry.mjs";

export async function cmdTriage(args) {
  const issues = await listOpenIssuesByLabel(LABEL_REQUEST);
  const registry = readRegistry();
  const originMainRegistry = readOriginMainRegistry();

  const readyForReview = [];
  const needsInfo = [];
  const waitingInfo = [];
  const alreadyIndexed = [];
  const duplicates = [];
  const errors = [];
  let skippedLabeled = 0;

  const seenCanonicalToIssue = new Map();

  for (const iss of issues) {
    if (
      hasLabel(iss, LABEL_APPROVED) ||
      hasLabel(iss, LABEL_REJECTED) ||
      hasLabel(iss, LABEL_HUMAN_REVIEW)
    ) {
      skippedLabeled++;
      continue;
    }

    const hadNeedsInfo = hasLabel(iss, LABEL_NEEDS_INFO);
    const slug = extractSlugFromIssue(iss.title, iss.body);

    if (!slug) {
      const item = {
        issue_number: iss.number,
        issue_url: iss.html_url,
        title: iss.title,
        reason_code: "invalid_slug",
        reason: "No valid owner/repo slug found in issue title or body",
      };
      if (hadNeedsInfo) waitingInfo.push(item);
      else needsInfo.push(item);
      continue;
    }

    const existing = findRegistryEntry(registry, slug);
    if (existing && hasCompleteLocalTranslations(existing)) {
      const canonicalSlug = `${existing.owner}/${existing.repo}`;
      const publishedEntry = originMainRegistry ? findRegistryEntry(originMainRegistry, canonicalSlug) : null;
      alreadyIndexed.push({
        issue_number: iss.number,
        issue_url: iss.html_url,
        slug: canonicalSlug,
        published_on_origin_main: Boolean(publishedEntry && publishedEntry.enabled !== false),
      });
      if (!seenCanonicalToIssue.has(canonicalSlug.toLowerCase())) {
        seenCanonicalToIssue.set(canonicalSlug.toLowerCase(), iss.number);
      }
      continue;
    }

    let upstream;
    try {
      upstream = await inspectUpstreamRepo(slug, { includeDetails: true });
    } catch (err) {
      errors.push({
        issue_number: iss.number,
        issue_url: iss.html_url,
        requested_slug: slug,
        error: err instanceof Error ? err.message : String(err),
      });
      continue;
    }

    if (!upstream.ok) {
      const item = {
        issue_number: iss.number,
        issue_url: iss.html_url,
        requested_slug: slug,
        slug: upstream.canonicalSlug || slug,
        is_fork: Boolean(upstream.isFork),
        parent_slug: upstream.parentSlug || "",
        readme_bytes: upstream.readmeBytes ?? null,
        repo_status: upstream.repoStatus || "",
        reason_code: upstream.reasonCode || "repo_unavailable",
        reason: upstream.reason,
      };
      if (hadNeedsInfo) waitingInfo.push(item);
      else needsInfo.push(item);
      continue;
    }

    const existingCanonical = findRegistryEntry(registry, upstream.canonicalSlug);
    if (existingCanonical && hasCompleteLocalTranslations(existingCanonical)) {
      const canonicalSlug = `${existingCanonical.owner}/${existingCanonical.repo}`;
      const publishedEntry = originMainRegistry ? findRegistryEntry(originMainRegistry, canonicalSlug) : null;
      alreadyIndexed.push({
        issue_number: iss.number,
        issue_url: iss.html_url,
        slug: canonicalSlug,
        published_on_origin_main: Boolean(publishedEntry && publishedEntry.enabled !== false),
      });
      if (!seenCanonicalToIssue.has(canonicalSlug.toLowerCase())) {
        seenCanonicalToIssue.set(canonicalSlug.toLowerCase(), iss.number);
      }
      continue;
    }

    if (!upstream.hasZdocLink) {
      const foundZdocUrls = Array.isArray(upstream.foundZdocUrls) ? upstream.foundZdocUrls : [];
      const hasOtherZdocUrl = foundZdocUrls.length > 0;
      const item = {
        issue_number: iss.number,
        issue_url: iss.html_url,
        requested_slug: slug,
        slug: upstream.canonicalSlug,
        stars: upstream.stars,
        is_fork: upstream.isFork,
        parent_slug: upstream.parentSlug,
        readme_bytes: upstream.readmeBytes,
        found_zdoc_urls: foundZdocUrls,
        reason_code: hasOtherZdocUrl ? "invalid_zdoc_link" : "missing_zdoc_link",
        reason: hasOtherZdocUrl
          ? `README links to zdoc.app (${foundZdocUrls.join(", ")}) but does not include this repository's path (/${upstream.canonicalSlug})`
          : "README does not embed a zdoc.app or readme-i18n.com link pointing to this repository",
      };
      if (hadNeedsInfo) waitingInfo.push(item);
      else needsInfo.push(item);
      continue;
    }

    const key = upstream.canonicalSlug.toLowerCase();
    if (seenCanonicalToIssue.has(key)) {
      duplicates.push({
        issue_number: iss.number,
        issue_url: iss.html_url,
        slug: upstream.canonicalSlug,
        duplicate_of: seenCanonicalToIssue.get(key),
      });
      continue;
    }
    seenCanonicalToIssue.set(key, iss.number);

    readyForReview.push({
      issue_number: iss.number,
      issue_url: iss.html_url,
      title: iss.title,
      author: iss.user?.login || "",
      issue_created_at: iss.created_at || "",
      labels: getIssueLabelNames(iss),
      had_needs_info: hadNeedsInfo,
      issue_notes: extractIssueNotes(iss.body),
      requested_slug: slug,
      slug: upstream.canonicalSlug,
      stars: upstream.stars,
      is_fork: upstream.isFork,
      parent_slug: upstream.parentSlug,
      language: upstream.language || "",
      license: upstream.license || "",
      description: upstream.description || "",
      topics: upstream.topics || [],
      homepage: upstream.homepage || "",
      repo_created_at: upstream.createdAt || "",
      repo_pushed_at: upstream.pushedAt || "",
      readme_bytes: upstream.readmeBytes,
      detected_source_lang: upstream.detectedSourceLang,
      embedded_langs: upstream.embeddedLangs,
      target_langs: upstream.targetLangs,
      has_zdoc_link: true,
      readme_excerpt: upstream.readmeExcerpt || "",
    });
  }

  const report = {
    checked_at: new Date().toISOString(),
    total_open_repo_request: issues.length,
    skipped_labeled: skippedLabeled,
    ready_for_review: readyForReview,
    needs_info: needsInfo,
    waiting_info: waitingInfo,
    already_indexed: alreadyIndexed,
    duplicates,
    errors,
  };

  if (args.json) {
    console.log(JSON.stringify(report, null, 2));
    return;
  }

  console.log(
    `[local-onboard] Triaged ${issues.length} open "${LABEL_REQUEST}" issue(s) (${skippedLabeled} already labeled): ${readyForReview.length} ready for review, ${needsInfo.length} needs-info, ${waitingInfo.length} waiting-info, ${alreadyIndexed.length} already indexed, ${duplicates.length} duplicate, ${errors.length} error.`
  );
  for (const r of readyForReview) {
    const kb = (r.readme_bytes / 1024).toFixed(1);
    const langsLabel = Array.isArray(r.target_langs) && r.target_langs.length > 0 ? r.target_langs.join(",") : "all(8)";
    const forkTag = r.is_fork ? `, fork of ${r.parent_slug || "unknown"}` : "";
    const recoveredTag = r.had_needs_info ? " [recovered from needs-info]" : "";
    console.log(
      `  REVIEW   #${r.issue_number}  ${r.slug}  (${r.stars}★, ${kb} KB, src=${r.detected_source_lang}, langs=${langsLabel}${forkTag})${recoveredTag}`
    );
  }
  for (const n of needsInfo) {
    console.log(`  NEEDS    #${n.issue_number}  ${n.slug || n.title}  [${n.reason_code}] — ${n.reason}`);
  }
  for (const w of waitingInfo) {
    console.log(`  WAITING  #${w.issue_number}  ${w.slug || w.title}  [${w.reason_code}] (already labeled needs-info)`);
  }
  for (const a of alreadyIndexed) {
    console.log(`  INDEXED  #${a.issue_number}  ${a.slug}  (origin/main=${a.published_on_origin_main})`);
  }
  for (const d of duplicates) {
    console.log(`  DUP      #${d.issue_number}  ${d.slug}  (duplicate of #${d.duplicate_of})`);
  }
  for (const e of errors) {
    console.log(`  ERROR    #${e.issue_number}  ${e.requested_slug}  — ${e.error}`);
  }
}

export async function cmdTriageApprove(args) {
  const issue = await fetchOpenRepoRequestIssueOrExit(args.triageApprove, "--triage-approve");
  const slug = extractSlugFromIssue(issue.title, issue.body);
  if (!slug) {
    console.error(`[local-onboard] Refusing --triage-approve #${issue.number}: no valid owner/repo slug found.`);
    process.exit(1);
  }

  // Independent hard-check guardrail (never bypassed even if caller was prompt-injected)
  const upstream = await inspectUpstreamRepo(slug);
  if (!upstream.ok) {
    console.error(`[local-onboard] Refusing --triage-approve #${issue.number} (${slug}): ${upstream.reason}`);
    process.exit(1);
  }
  if (!upstream.hasZdocLink) {
    console.error(
      `[local-onboard] Refusing --triage-approve #${issue.number} (${upstream.canonicalSlug}): README does not embed a zdoc.app / readme-i18n.com link pointing to this repository.`
    );
    process.exit(1);
  }

  const registry = readRegistry();
  const existing = findRegistryEntry(registry, upstream.canonicalSlug);
  if (existing && hasCompleteLocalTranslations(existing)) {
    const originRegistry = readOriginMainRegistry();
    const published = originRegistry ? findRegistryEntry(originRegistry, upstream.canonicalSlug) : null;
    if (published && published.enabled !== false) {
      console.log(
        `[local-onboard] Note: ${upstream.canonicalSlug} is already published on origin/main; consider running --triage-close-indexed ${issue.number} to comment live URLs and close this issue.`
      );
    }
  }

  const alreadyApproved = hasLabel(issue, LABEL_APPROVED);
  if (!alreadyApproved) {
    await addIssueLabels(issue.number, [LABEL_APPROVED]);
  }
  for (const staleLabel of [LABEL_NEEDS_INFO, LABEL_HUMAN_REVIEW, LABEL_REJECTED]) {
    if (hasLabel(issue, staleLabel)) {
      await removeIssueLabelSafe(issue.number, staleLabel);
    }
  }

  console.log(
    `[local-onboard] ${alreadyApproved ? "Already approved" : "Approved"} #${issue.number} (${upstream.canonicalSlug}, ${upstream.stars}★, ${(upstream.readmeBytes / 1024).toFixed(1)} KB${upstream.isFork ? ", fork" : ""}).`
  );
}

export async function cmdTriageNeedsInfo(args) {
  const issue = await fetchOpenRepoRequestIssueOrExit(args.triageNeedsInfo, "--triage-needs-info");
  if (hasLabel(issue, LABEL_APPROVED)) {
    console.log(`[local-onboard] Skipping --triage-needs-info #${issue.number}: already labeled "${LABEL_APPROVED}".`);
    return;
  }
  if (hasLabel(issue, LABEL_NEEDS_INFO)) {
    console.log(
      `[local-onboard] Skipping --triage-needs-info #${issue.number}: already labeled "${LABEL_NEEDS_INFO}" (avoiding duplicate comment).`
    );
    return;
  }

  const slug = extractSlugFromIssue(issue.title, issue.body);
  let reasonCode = "invalid_slug";
  let commentCtx = {};

  if (slug) {
    const registry = readRegistry();
    const existing = findRegistryEntry(registry, slug);
    if (existing && hasCompleteLocalTranslations(existing)) {
      console.error(
        `[local-onboard] Refusing --triage-needs-info #${issue.number}: ${existing.owner}/${existing.repo} is already indexed locally. Use --triage-close-indexed instead.`
      );
      process.exit(1);
    }

    const upstream = await inspectUpstreamRepo(slug);
    if (!upstream.ok) {
      reasonCode = upstream.reasonCode || "repo_unavailable";
      commentCtx = {
        requestedSlug: slug,
        canonicalSlug: upstream.canonicalSlug || slug,
        isFork: Boolean(upstream.isFork),
        parentSlug: upstream.parentSlug || "",
        readmeBytes: upstream.readmeBytes,
        repoStatus: upstream.repoStatus || "",
      };
    } else if (!upstream.hasZdocLink) {
      const existingCanonical = findRegistryEntry(registry, upstream.canonicalSlug);
      if (existingCanonical && hasCompleteLocalTranslations(existingCanonical)) {
        console.error(
          `[local-onboard] Refusing --triage-needs-info #${issue.number}: ${existingCanonical.owner}/${existingCanonical.repo} is already indexed locally. Use --triage-close-indexed instead.`
        );
        process.exit(1);
      }
      const foundZdocUrls = Array.isArray(upstream.foundZdocUrls) ? upstream.foundZdocUrls : [];
      reasonCode = foundZdocUrls.length > 0 ? "invalid_zdoc_link" : "missing_zdoc_link";
      commentCtx = {
        requestedSlug: slug,
        canonicalSlug: upstream.canonicalSlug,
        isFork: Boolean(upstream.isFork),
        parentSlug: upstream.parentSlug || "",
        readmeBytes: upstream.readmeBytes,
        foundZdocUrls,
      };
    } else {
      console.error(
        `[local-onboard] Refusing --triage-needs-info #${issue.number} (${upstream.canonicalSlug}): repository now passes all hard checks (including zdoc link). Review and use --triage-approve instead.`
      );
      process.exit(1);
    }
  }

  const commentBody = buildNeedsInfoComment(reasonCode, commentCtx);
  await addIssueLabels(issue.number, [LABEL_NEEDS_INFO]);
  await createIssueComment(issue.number, commentBody);
  console.log(
    `[local-onboard] Labeled #${issue.number} "${LABEL_NEEDS_INFO}" [${reasonCode}] and posted guidance comment.`
  );
}

export async function cmdTriageReject(args) {
  const issue = await fetchOpenRepoRequestIssueOrExit(args.triageReject, "--triage-reject");
  if (hasLabel(issue, LABEL_REJECTED)) {
    console.log(
      `[local-onboard] Skipping --triage-reject #${issue.number}: already labeled "${LABEL_REJECTED}" (avoiding duplicate comment).`
    );
    return;
  }

  const slug = extractSlugFromIssue(issue.title, issue.body);
  const commentBody = buildRejectedComment(slug, args.reason);

  await addIssueLabels(issue.number, [LABEL_REJECTED]);
  for (const staleLabel of [LABEL_APPROVED, LABEL_NEEDS_INFO, LABEL_HUMAN_REVIEW]) {
    if (hasLabel(issue, staleLabel)) {
      await removeIssueLabelSafe(issue.number, staleLabel);
    }
  }
  await createIssueComment(issue.number, commentBody);
  console.log(
    `[local-onboard] Labeled #${issue.number}${slug ? ` (${slug})` : ""} "${LABEL_REJECTED}" and posted polite guidance comment.`
  );
}

export async function cmdTriageHumanReview(args) {
  const issue = await fetchOpenRepoRequestIssueOrExit(args.triageHumanReview, "--triage-human-review");
  if (hasLabel(issue, LABEL_HUMAN_REVIEW)) {
    console.log(
      `[local-onboard] Skipping --triage-human-review #${issue.number}: already labeled "${LABEL_HUMAN_REVIEW}".`
    );
    return;
  }

  await addIssueLabels(issue.number, [LABEL_HUMAN_REVIEW]);
  console.log(`[local-onboard] Labeled #${issue.number} "${LABEL_HUMAN_REVIEW}" for maintainer follow-up.`);
}

export async function cmdTriageCloseIndexed(args) {
  const issue = await fetchOpenRepoRequestIssueOrExit(args.triageCloseIndexed, "--triage-close-indexed");
  const slug = extractSlugFromIssue(issue.title, issue.body);
  if (!slug) {
    console.error(`[local-onboard] Refusing --triage-close-indexed #${issue.number}: no valid owner/repo slug found.`);
    process.exit(1);
  }

  const originRegistry = readOriginMainRegistry();
  if (!originRegistry) {
    console.error("[local-onboard] Could not read origin/main:content/registry.json.");
    process.exit(1);
  }

  let publishedEntry = findRegistryEntry(originRegistry, slug);
  if (!publishedEntry) {
    const [reqOwner, reqRepo] = slug.split("/");
    const info = await ghRequest(`/repos/${encodeURIComponent(reqOwner)}/${encodeURIComponent(reqRepo)}`, {
      allow404: true,
    }).catch(() => null);
    if (info?.owner?.login && info?.name) {
      publishedEntry = findRegistryEntry(originRegistry, `${info.owner.login}/${info.name}`);
    }
  }

  if (!publishedEntry || publishedEntry.enabled === false) {
    console.error(
      `[local-onboard] Refusing --triage-close-indexed #${issue.number} (${slug}): repository is not yet published and enabled on origin/main.`
    );
    process.exit(1);
  }

  const canonicalSlug = `${publishedEntry.owner}/${publishedEntry.repo}`;
  const publishedMeta = readPublishedMeta(publishedEntry.owner, publishedEntry.repo, false);
  const commentBody = buildPublishedComment(canonicalSlug, publishedEntry, publishedMeta);

  await createIssueComment(issue.number, commentBody);
  for (const staleLabel of [LABEL_NEEDS_INFO, LABEL_ONBOARD_FAILED, LABEL_HUMAN_REVIEW]) {
    if (hasLabel(issue, staleLabel)) {
      await removeIssueLabelSafe(issue.number, staleLabel);
    }
  }
  await closeIssueAsCompleted(issue.number);

  console.log(`[local-onboard] Commented live URLs and closed already-indexed issue #${issue.number} (${canonicalSlug}).`);
}
