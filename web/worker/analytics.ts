export interface AnalyticsEnv {
  DB?: D1Database;
  UV_HASH_SALT?: string;
  METRICS_ADMIN_TOKEN?: string;
}

const ONLINE_WINDOW_SECONDS = 300; // 5 minutes
const DEDUP_RETENTION_DAYS = 2;
const DEFAULT_SALT = "zdoc-uv-v1";

export const BOT_UA_RE =
  /bot|crawler|spider|slurp|bingpreview|lighthouse|headless|phantom|puppeteer|playwright|curl|wget|python-requests|go-http-client|axios|node-fetch|facebookexternalhit|twitterbot|slackbot|discordbot|whatsapp|telegrambot|bytespider|gptbot|claudebot|anthropic-ai|ccbot|semrush|ahrefs|mj12bot|dotbot/i;

export function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export function utcDateString(offsetDays = 0): string {
  const d = new Date(Date.now() + offsetDays * 86_400_000);
  return d.toISOString().slice(0, 10);
}

export function isLocalHostname(hostname: string): boolean {
  return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1";
}

export function isSameOriginAllowed(request: Request, url: URL): boolean {
  const origin = request.headers.get("origin");
  if (origin && origin !== url.origin) {
    return false;
  }
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "same-site" && fetchSite !== "none") {
    return false;
  }
  return true;
}

export function extractClientIp(request: Request): string {
  return (
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "127.0.0.1"
  );
}

export function getAnalyticsSalt(env: AnalyticsEnv): string {
  return env.UV_HASH_SALT || DEFAULT_SALT;
}

export async function computeVisitorHash(ip: string, ua: string, date: string, salt: string): Promise<string> {
  const raw = new TextEncoder().encode(`${ip}|${ua}|${date}|${salt}`);
  const digest = await crypto.subtle.digest("SHA-256", raw);
  const bytes = new Uint8Array(digest).slice(0, 8);
  let hex = "";
  for (const b of bytes) {
    hex += b.toString(16).padStart(2, "0");
  }
  return hex;
}

interface TodayCountsRow {
  locale_uv: number;
  repo_uv: number;
}

interface OnlineCountsRow {
  repo_online: number;
  locale_online: number;
}

export async function handleUvRequest(
  request: Request,
  url: URL,
  env: AnalyticsEnv,
  ctx: ExecutionContext,
  supportedLocales: Set<string>,
  resolveCanonicalRepo: (slug: string) => Promise<string | null>,
): Promise<Response> {
  if (request.method !== "POST") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }
  if (!env.DB) {
    return jsonResponse({ error: "Analytics database not configured" }, 503);
  }
  if (!isSameOriginAllowed(request, url)) {
    return jsonResponse({ error: "Forbidden origin" }, 403);
  }

  let body: { repo?: unknown; locale?: unknown; mode?: unknown; desktop?: unknown };
  try {
    body = (await request.json()) as { repo?: unknown; locale?: unknown; mode?: unknown; desktop?: unknown };
  } catch {
    return jsonResponse({ error: "Invalid JSON body" }, 400);
  }

  const rawRepo = typeof body.repo === "string" ? body.repo.trim() : "";
  const locale = typeof body.locale === "string" ? body.locale.trim().toLowerCase() : "";
  const mode = body.mode === "ping" ? "ping" : "view";
  const isDesktop = body.desktop === true;
  const desktopInt = isDesktop ? 1 : 0;

  if (!rawRepo || !supportedLocales.has(locale)) {
    return jsonResponse({ error: "Invalid repo or locale" }, 400);
  }

  const canonicalRepo = await resolveCanonicalRepo(rawRepo);
  if (!canonicalRepo) {
    return jsonResponse({ error: "Repository not indexed" }, 404);
  }

  const today = utcDateString(0);
  const nowSec = Math.floor(Date.now() / 1000);
  const cutoffSec = nowSec - ONLINE_WINDOW_SECONDS;
  const ua = request.headers.get("user-agent") || "";
  const isBot = !isLocalHostname(url.hostname) && (!ua || BOT_UA_RE.test(ua));

  try {
    if (!isBot) {
      const ip = extractClientIp(request);
      const salt = getAnalyticsSalt(env);
      const visitorHash = await computeVisitorHash(ip, ua, today, salt);

      if (mode === "ping") {
        await env.DB.prepare(
          "UPDATE uv_dedup SET last_seen = ? WHERE date = ? AND repo_slug = ? AND locale = ? AND visitor_hash = ?",
        )
          .bind(nowSec, today, canonicalRepo, locale, visitorHash)
          .run();
      } else {
        const writeWithDesktop = async () => {
          const insertRes = await env.DB!.prepare(
            "INSERT OR IGNORE INTO uv_dedup (date, repo_slug, locale, visitor_hash, last_seen, is_desktop) VALUES (?, ?, ?, ?, ?, ?)",
          )
            .bind(today, canonicalRepo, locale, visitorHash, nowSec, desktopInt)
            .run();

          const isNew = (insertRes.meta?.changes ?? 0) > 0;
          let desktopUvInc = 0;

          if (isNew) {
            desktopUvInc = desktopInt;
            await env.DB!.prepare(
              `INSERT INTO daily_stats (date, repo_slug, locale, uv, pv, desktop_uv, desktop_pv)
               VALUES (?, ?, ?, 1, 1, ?, ?)
               ON CONFLICT(date, repo_slug, locale)
               DO UPDATE SET
                 uv = uv + excluded.uv,
                 pv = pv + 1,
                 desktop_uv = desktop_uv + excluded.desktop_uv,
                 desktop_pv = desktop_pv + excluded.desktop_pv`,
            )
              .bind(today, canonicalRepo, locale, desktopUvInc, desktopInt)
              .run();
          } else {
            if (isDesktop) {
              const promoteRes = await env.DB!.prepare(
                "UPDATE uv_dedup SET is_desktop = 1, last_seen = ? WHERE date = ? AND repo_slug = ? AND locale = ? AND visitor_hash = ? AND is_desktop = 0",
              )
                .bind(nowSec, today, canonicalRepo, locale, visitorHash)
                .run();
              if ((promoteRes.meta?.changes ?? 0) > 0) {
                desktopUvInc = 1;
              }
            }

            const upsertStatsStmt = env.DB!.prepare(
              `INSERT INTO daily_stats (date, repo_slug, locale, uv, pv, desktop_uv, desktop_pv)
               VALUES (?, ?, ?, 0, 1, ?, ?)
               ON CONFLICT(date, repo_slug, locale)
               DO UPDATE SET
                 pv = pv + 1,
                 desktop_uv = desktop_uv + excluded.desktop_uv,
                 desktop_pv = desktop_pv + excluded.desktop_pv`,
            ).bind(today, canonicalRepo, locale, desktopUvInc, desktopInt);

            if (desktopUvInc === 1) {
              await upsertStatsStmt.run();
            } else {
              const updateSeenStmt = env.DB!.prepare(
                "UPDATE uv_dedup SET last_seen = ? WHERE date = ? AND repo_slug = ? AND locale = ? AND visitor_hash = ?",
              ).bind(nowSec, today, canonicalRepo, locale, visitorHash);
              await env.DB!.batch([updateSeenStmt, upsertStatsStmt]);
            }
          }
        };

        try {
          await writeWithDesktop();
        } catch (writeErr) {
          // Graceful fallback during zero-downtime rollout before 0003_metrics.sql is applied
          const msg = writeErr instanceof Error ? writeErr.message : String(writeErr);
          if (!/no such column/i.test(msg)) {
            throw writeErr;
          }
          const insertRes = await env.DB.prepare(
            "INSERT OR IGNORE INTO uv_dedup (date, repo_slug, locale, visitor_hash, last_seen) VALUES (?, ?, ?, ?, ?)",
          )
            .bind(today, canonicalRepo, locale, visitorHash, nowSec)
            .run();
          const isNew = (insertRes.meta?.changes ?? 0) > 0;
          const upsertLegacyStmt = env.DB.prepare(
            `INSERT INTO daily_stats (date, repo_slug, locale, uv, pv)
             VALUES (?, ?, ?, ?, 1)
             ON CONFLICT(date, repo_slug, locale)
             DO UPDATE SET uv = uv + excluded.uv, pv = pv + 1`,
          ).bind(today, canonicalRepo, locale, isNew ? 1 : 0);
          if (isNew) {
            await upsertLegacyStmt.run();
          } else {
            const updateSeenStmt = env.DB.prepare(
              "UPDATE uv_dedup SET last_seen = ? WHERE date = ? AND repo_slug = ? AND locale = ? AND visitor_hash = ?",
            ).bind(nowSec, today, canonicalRepo, locale, visitorHash);
            await env.DB.batch([updateSeenStmt, upsertLegacyStmt]);
          }
        }

        // Probabilistic background cleanup of expired dedup rows (> 2 days old)
        if (Math.random() < 0.02) {
          const pruneBefore = utcDateString(-DEDUP_RETENTION_DAYS);
          ctx.waitUntil(
            env.DB.prepare("DELETE FROM uv_dedup WHERE date < ?")
              .bind(pruneBefore)
              .run()
              .catch(() => {}),
          );
        }
      }
    }

    const [todayRes, onlineRes] = await env.DB.batch([
      env.DB.prepare(
        `SELECT
           COALESCE(SUM(CASE WHEN locale = ? THEN uv ELSE 0 END), 0) AS locale_uv,
           COALESCE(SUM(uv), 0) AS repo_uv
         FROM daily_stats
         WHERE repo_slug = ? AND date = ?`,
      ).bind(locale, canonicalRepo, today),
      env.DB.prepare(
        `SELECT
           COUNT(DISTINCT visitor_hash) AS repo_online,
           COUNT(DISTINCT CASE WHEN locale = ? THEN visitor_hash END) AS locale_online
         FROM uv_dedup
         WHERE repo_slug = ? AND last_seen >= ?`,
      ).bind(locale, canonicalRepo, cutoffSec),
    ]);

    const todayRow = (todayRes.results?.[0] as TodayCountsRow | undefined) || { locale_uv: 0, repo_uv: 0 };
    const onlineRow = (onlineRes.results?.[0] as OnlineCountsRow | undefined) || { repo_online: 0, locale_online: 0 };

    return jsonResponse({
      repo: canonicalRepo,
      locale,
      date: today,
      localeUv: Number(todayRow.locale_uv) || 0,
      repoUv: Number(todayRow.repo_uv) || 0,
      localeOnline: Number(onlineRow.locale_online) || 0,
      repoOnline: Number(onlineRow.repo_online) || 0,
    });
  } catch (err) {
    console.error("[api/uv] D1 error:", err);
    return jsonResponse({ error: "Analytics unavailable" }, 500);
  }
}

interface DailyStatRow {
  date: string;
  locale: string;
  uv: number;
  pv: number;
}

interface HistoryDaysRow {
  history_days: number;
}

interface RepoOnlineRow {
  repo_online: number;
}

export async function handleStatsRequest(
  request: Request,
  url: URL,
  env: AnalyticsEnv,
  resolveCanonicalRepo: (slug: string) => Promise<string | null>,
): Promise<Response> {
  if (request.method !== "GET") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }
  if (!env.DB) {
    return jsonResponse({ error: "Analytics database not configured" }, 503);
  }

  const rawRepo = url.searchParams.get("repo")?.trim() || "";
  if (!rawRepo) {
    return jsonResponse({ error: "Missing repo parameter" }, 400);
  }

  const canonicalRepo = await resolveCanonicalRepo(rawRepo);
  if (!canonicalRepo) {
    return jsonResponse({ error: "Repository not indexed" }, 404);
  }

  const rawDays = Number.parseInt(url.searchParams.get("days") || "30", 10);
  const days = rawDays === 7 ? 7 : 30;
  const today = utcDateString(0);
  const startDate = utcDateString(-(days - 1));
  const cutoffSec = Math.floor(Date.now() / 1000) - ONLINE_WINDOW_SECONDS;

  try {
    const [statsRes, historyRes, onlineRes] = await env.DB.batch([
      env.DB.prepare(
        `SELECT date, locale, uv, pv
         FROM daily_stats
         WHERE repo_slug = ? AND date >= ?
         ORDER BY date ASC`,
      ).bind(canonicalRepo, startDate),
      env.DB.prepare("SELECT COUNT(DISTINCT date) AS history_days FROM daily_stats WHERE repo_slug = ?").bind(
        canonicalRepo,
      ),
      env.DB.prepare("SELECT COUNT(DISTINCT visitor_hash) AS repo_online FROM uv_dedup WHERE repo_slug = ? AND last_seen >= ?").bind(
        canonicalRepo,
        cutoffSec,
      ),
    ]);

    const rows = (statsRes.results || []) as DailyStatRow[];
    const historyDays = Number((historyRes.results?.[0] as HistoryDaysRow | undefined)?.history_days) || 0;
    const repoOnline = Number((onlineRes.results?.[0] as RepoOnlineRow | undefined)?.repo_online) || 0;

    // Build zero-filled date map for continuous X-axis
    const seriesMap = new Map<
      string,
      { date: string; totalUv: number; totalPv: number; byLocale: Record<string, number> }
    >();
    for (let i = days - 1; i >= 0; i--) {
      const dateStr = utcDateString(-i);
      seriesMap.set(dateStr, { date: dateStr, totalUv: 0, totalPv: 0, byLocale: {} });
    }

    const localeTotals = new Map<string, { uv: number; pv: number }>();
    let totalUv = 0;
    let totalPv = 0;

    for (const row of rows) {
      const uv = Number(row.uv) || 0;
      const pv = Number(row.pv) || 0;
      totalUv += uv;
      totalPv += pv;

      const prevLoc = localeTotals.get(row.locale) || { uv: 0, pv: 0 };
      prevLoc.uv += uv;
      prevLoc.pv += pv;
      localeTotals.set(row.locale, prevLoc);

      const dayBucket = seriesMap.get(row.date);
      if (dayBucket) {
        dayBucket.totalUv += uv;
        dayBucket.totalPv += pv;
        dayBucket.byLocale[row.locale] = (dayBucket.byLocale[row.locale] || 0) + uv;
      }
    }

    const locales = Array.from(localeTotals.entries())
      .map(([locale, counts]) => ({ locale, uv: counts.uv, pv: counts.pv }))
      .sort((a, b) => b.uv - a.uv);

    const series = Array.from(seriesMap.values());
    const todayBucket = seriesMap.get(today);

    return jsonResponse({
      repo: canonicalRepo,
      days,
      today,
      historyDays,
      repoOnline,
      todayRepoUv: todayBucket?.totalUv || 0,
      totals: { uv: totalUv, pv: totalPv },
      locales,
      series,
    });
  } catch (err) {
    console.error("[api/stats] D1 error:", err);
    return jsonResponse({ error: "Analytics unavailable" }, 500);
  }
}
