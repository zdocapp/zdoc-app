import {
  BOT_UA_RE,
  computeVisitorHash,
  extractClientIp,
  getAnalyticsSalt,
  isLocalHostname,
  isSameOriginAllowed,
  jsonResponse,
  utcDateString,
  type AnalyticsEnv,
} from "./analytics";

const DEDUP_RETENTION_DAYS = 2;
const MAX_BODY_BYTES = 4096;
const MAX_BATCH_EVENTS = 8;
const MAX_RANGE_DAYS = 180;

const VALID_SLOTS = new Set([
  "repo_sidebar",
  "repo_rail_left",
  "repo_rail_right",
  "repo_footer",
]);
const VALID_AD_KINDS = new Set(["sponsor", "cta_empty", "cta_header"]);
const VALID_SLOT_ACTIONS = new Set(["eligible", "imp", "click"]);
const VALID_FUNNEL_EVENTS = new Set([
  "advertise_view",
  "advertise_copy_email",
  "advertise_mailto_click",
  "missing_lang",
  "ai_cta_click",
  "trending_view",
  "trending_click_zdoc",
  "trending_click_github",
]);
const VALID_AI_ACTIONS = new Set(["chatgpt", "copy_md", "download_md"]);
const VALID_ENTRY_TYPES = new Set(["home", "repo", "trending", "advertise", "add", "other"]);
const VALID_ITEM_ID_RE = /^[a-z0-9][a-z0-9_-]{0,63}$/i;
const VALID_REPO_SLUG_RE = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?\/[A-Za-z0-9._-]{1,100}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function isAuthorizedMetricsAdmin(request: Request, env: AnalyticsEnv): boolean {
  const secret = env.METRICS_ADMIN_TOKEN?.trim();
  if (!secret) return false;
  const auth = request.headers.get("authorization") || "";
  if (!auth.startsWith("Bearer ")) return false;
  const provided = auth.slice(7).trim();
  return timingSafeEqual(provided, secret);
}

function normalizeToken(raw: unknown, fallback = "none", maxLen = 48): string {
  if (typeof raw !== "string") return fallback;
  let value = raw.trim().toLowerCase();
  if (!value) return fallback;
  if (value.startsWith("www.")) {
    value = value.slice(4);
  }
  value = value.replace(/[^a-z0-9._:/-]/g, "");
  if (!value) return fallback;
  return value.length > maxLen ? value.slice(0, maxLen) : value;
}

function isSelfSource(source: string): boolean {
  return (
    source === "zdoc.app" ||
    source.endsWith(".zdoc.app") ||
    source === "localhost" ||
    source.startsWith("localhost:") ||
    source === "127.0.0.1" ||
    source.startsWith("127.0.0.1:")
  );
}

function safeRate(numerator: number, denominator: number): number | null {
  if (!denominator || denominator <= 0) return null;
  return Math.round((numerator / denominator) * 10000) / 10000;
}

function maybePruneEventDedup(db: D1Database, ctx: ExecutionContext): void {
  if (Math.random() < 0.02) {
    const pruneBefore = utcDateString(-DEDUP_RETENTION_DAYS);
    ctx.waitUntil(
      db
        .prepare("DELETE FROM event_dedup WHERE date < ?")
        .bind(pruneBefore)
        .run()
        .catch(() => {}),
    );
  }
}

async function claimDailyDedup(
  db: D1Database,
  date: string,
  dedupKey: string,
  visitorHash: string,
): Promise<boolean> {
  const res = await db
    .prepare("INSERT OR IGNORE INTO event_dedup (date, dedup_key, visitor_hash) VALUES (?, ?, ?)")
    .bind(date, dedupKey, visitorHash)
    .run();
  return (res.meta?.changes ?? 0) > 0;
}

export async function recordServerFunnelEvent(
  request: Request,
  url: URL,
  env: AnalyticsEnv,
  eventName: "add_repo_submit" | "add_repo_accepted",
  locale: string,
  targetKey: string,
): Promise<void> {
  if (!env.DB) return;
  const ua = request.headers.get("user-agent") || "";
  const isBot = !isLocalHostname(url.hostname) && (!ua || BOT_UA_RE.test(ua));
  if (isBot) return;

  try {
    const today = utcDateString(0);
    const ip = extractClientIp(request);
    const visitorHash = await computeVisitorHash(ip, ua, today, getAnalyticsSalt(env));
    const safeLocale = locale || "unknown";
    const safeKey = normalizeToken(targetKey, "unknown", 64);
    const isNew = await claimDailyDedup(env.DB, today, `fn|${eventName}|${safeLocale}|${safeKey}`, visitorHash);

    await env.DB.prepare(
      `INSERT INTO daily_funnel_stats (date, event_name, locale, target_key, count, unique_count)
       VALUES (?, ?, ?, ?, 1, ?)
       ON CONFLICT(date, event_name, locale, target_key)
       DO UPDATE SET count = count + 1, unique_count = unique_count + excluded.unique_count`,
    )
      .bind(today, eventName, safeLocale, safeKey, isNew ? 1 : 0)
      .run();
  } catch (err) {
    console.error("[metrics] recordServerFunnelEvent error:", err);
  }
}

async function processSingleEvent(
  body: Record<string, unknown>,
  db: D1Database,
  today: string,
  visitorHash: string,
  supportedLocales: Set<string>,
  resolveCanonicalRepo: (slug: string) => Promise<string | null>,
): Promise<boolean> {
  const type = typeof body.t === "string" ? body.t : "";

  if (type === "slot") {
    const action = typeof body.a === "string" ? body.a : "";
    const slot = typeof body.slot === "string" ? body.slot : "";
    const itemId = typeof body.item === "string" ? body.item.trim() : "";
    const kind = typeof body.kind === "string" ? body.kind : "";
    const rawRepo = typeof body.repo === "string" ? body.repo.trim() : "";
    const locale = typeof body.locale === "string" ? body.locale.trim().toLowerCase() : "";

    if (
      !VALID_SLOT_ACTIONS.has(action) ||
      !VALID_SLOTS.has(slot) ||
      !VALID_AD_KINDS.has(kind) ||
      !VALID_ITEM_ID_RE.test(itemId) ||
      !supportedLocales.has(locale) ||
      !rawRepo
    ) {
      return false;
    }

    const canonicalRepo = await resolveCanonicalRepo(rawRepo);
    if (!canonicalRepo) return false;

    let eligibleInc = 0;
    let impInc = 0;
    let uniqImpInc = 0;
    let clickInc = 0;
    let uniqClickInc = 0;

    if (action === "eligible") {
      eligibleInc = 1;
    } else if (action === "imp") {
      impInc = 1;
      const isNew = await claimDailyDedup(
        db,
        today,
        `ad:i|${slot}|${itemId}|${kind}|${canonicalRepo}|${locale}`,
        visitorHash,
      );
      uniqImpInc = isNew ? 1 : 0;
    } else if (action === "click") {
      clickInc = 1;
      const isNew = await claimDailyDedup(
        db,
        today,
        `ad:c|${slot}|${itemId}|${kind}|${canonicalRepo}|${locale}`,
        visitorHash,
      );
      uniqClickInc = isNew ? 1 : 0;
    }

    await db
      .prepare(
        `INSERT INTO daily_ad_stats
           (date, slot, item_id, kind, repo_slug, locale, eligible_views, impressions, unique_impressions, clicks, unique_clicks)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(date, slot, item_id, kind, repo_slug, locale)
         DO UPDATE SET
           eligible_views = eligible_views + excluded.eligible_views,
           impressions = impressions + excluded.impressions,
           unique_impressions = unique_impressions + excluded.unique_impressions,
           clicks = clicks + excluded.clicks,
           unique_clicks = unique_clicks + excluded.unique_clicks`,
      )
      .bind(
        today,
        slot,
        itemId,
        kind,
        canonicalRepo,
        locale,
        eligibleInc,
        impInc,
        uniqImpInc,
        clickInc,
        uniqClickInc,
      )
      .run();

    return true;
  }

  if (type === "fn") {
    const eventName = typeof body.ev === "string" ? body.ev : "";
    const locale = typeof body.locale === "string" ? body.locale.trim().toLowerCase() : "";

    if (!VALID_FUNNEL_EVENTS.has(eventName) || !supportedLocales.has(locale)) {
      return false;
    }

    let targetKey = "direct";
    if (eventName === "missing_lang") {
      const rawRepo = typeof body.repo === "string" ? body.repo.trim() : "";
      const requestedLang = typeof body.req_lang === "string" ? body.req_lang.trim().toLowerCase() : "";
      const canonicalRepo = rawRepo ? await resolveCanonicalRepo(rawRepo) : null;
      if (!canonicalRepo || !supportedLocales.has(requestedLang)) {
        return false;
      }
      targetKey = `${canonicalRepo}|${requestedLang}`;
    } else if (eventName === "ai_cta_click") {
      const action = typeof body.key === "string" ? body.key.trim().toLowerCase() : "";
      if (!VALID_AI_ACTIONS.has(action)) {
        return false;
      }
      targetKey = action;
    } else if (eventName === "trending_view") {
      targetKey = "page";
    } else if (eventName === "trending_click_zdoc") {
      const rawRepo = typeof body.repo === "string" ? body.repo.trim() : "";
      const canonicalRepo = rawRepo ? await resolveCanonicalRepo(rawRepo) : null;
      if (!canonicalRepo) {
        return false;
      }
      targetKey = canonicalRepo;
    } else if (eventName === "trending_click_github") {
      const rawRepo = typeof body.repo === "string" ? body.repo.trim() : "";
      if (!rawRepo || !VALID_REPO_SLUG_RE.test(rawRepo)) {
        return false;
      }
      const canonicalRepo = (await resolveCanonicalRepo(rawRepo)) || rawRepo;
      const hasZdoc = body.has_zdoc === true ? "1" : "0";
      targetKey = `${canonicalRepo}|${hasZdoc}`;
    } else {
      // advertise_view / advertise_copy_email / advertise_mailto_click
      const rawRepo = typeof body.ref_repo === "string" ? body.ref_repo.trim() : "";
      const rawVariant = typeof body.ref_variant === "string" ? body.ref_variant.trim().toLowerCase() : "";
      const rawSource = typeof body.ref_src === "string" ? body.ref_src.trim() : "";

      if (rawRepo) {
        const canonicalRepo = await resolveCanonicalRepo(rawRepo);
        if (canonicalRepo) {
          const safeVariant = rawVariant === "cta_header" || rawVariant === "cta_empty" ? rawVariant : "repo";
          targetKey = `repo:${canonicalRepo}|${safeVariant}`;
        }
      } else if (rawSource) {
        const normSrc = normalizeToken(rawSource, "", 48);
        if (normSrc && !isSelfSource(normSrc)) {
          targetKey = `ext:${normSrc}`;
        }
      }
    }

    const isNew = await claimDailyDedup(db, today, `fn|${eventName}|${locale}|${targetKey}`, visitorHash);

    await db
      .prepare(
        `INSERT INTO daily_funnel_stats (date, event_name, locale, target_key, count, unique_count)
         VALUES (?, ?, ?, ?, 1, ?)
         ON CONFLICT(date, event_name, locale, target_key)
         DO UPDATE SET count = count + 1, unique_count = unique_count + excluded.unique_count`,
      )
      .bind(today, eventName, locale, targetKey, isNew ? 1 : 0)
      .run();

    return true;
  }

  if (type === "acq") {
    const entryType = typeof body.entry === "string" ? body.entry.trim().toLowerCase() : "";
    const locale = typeof body.locale === "string" ? body.locale.trim().toLowerCase() : "";
    const source = normalizeToken(body.src, "", 48);
    const medium = normalizeToken(body.med, "none", 48);
    const campaign = normalizeToken(body.cmp, "none", 48);

    if (!VALID_ENTRY_TYPES.has(entryType) || !supportedLocales.has(locale) || !source || isSelfSource(source)) {
      return false;
    }

    const isNew = await claimDailyDedup(
      db,
      today,
      `acq|${source}|${medium}|${campaign}|${entryType}|${locale}`,
      visitorHash,
    );

    await db
      .prepare(
        `INSERT INTO daily_acquisition_stats (date, source, medium, campaign, entry_type, locale, sessions, views)
         VALUES (?, ?, ?, ?, ?, ?, ?, 1)
         ON CONFLICT(date, source, medium, campaign, entry_type, locale)
         DO UPDATE SET sessions = sessions + excluded.sessions, views = views + 1`,
      )
      .bind(today, source, medium, campaign, entryType, locale, isNew ? 1 : 0)
      .run();

    return true;
  }

  return false;
}

export async function handleEventRequest(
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
    return new Response(null, { status: 204 });
  }
  if (!isSameOriginAllowed(request, url)) {
    return jsonResponse({ error: "Forbidden origin" }, 403);
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return jsonResponse({ error: "Invalid body" }, 400);
  }
  if (!rawText || rawText.length > MAX_BODY_BYTES) {
    return jsonResponse({ error: "Invalid payload size" }, 400);
  }

  let events: Array<Record<string, unknown>> = [];
  try {
    const parsed = JSON.parse(rawText) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return jsonResponse({ error: "Invalid JSON object" }, 400);
    }
    const obj = parsed as Record<string, unknown>;
    if (Array.isArray(obj.batch)) {
      if (obj.batch.length === 0 || obj.batch.length > MAX_BATCH_EVENTS) {
        return jsonResponse({ error: "Invalid batch size" }, 400);
      }
      for (const item of obj.batch) {
        if (item && typeof item === "object" && !Array.isArray(item)) {
          events.push(item as Record<string, unknown>);
        }
      }
    } else {
      events = [obj];
    }
  } catch {
    return jsonResponse({ error: "Invalid JSON" }, 400);
  }

  if (events.length === 0) {
    return jsonResponse({ error: "Empty event payload" }, 400);
  }

  const ua = request.headers.get("user-agent") || "";
  const isBot = !isLocalHostname(url.hostname) && (!ua || BOT_UA_RE.test(ua));
  if (isBot) {
    return new Response(null, { status: 204 });
  }

  const today = utcDateString(0);
  const ip = extractClientIp(request);
  const visitorHash = await computeVisitorHash(ip, ua, today, getAnalyticsSalt(env));

  try {
    let accepted = 0;
    for (const ev of events) {
      const ok = await processSingleEvent(ev, env.DB, today, visitorHash, supportedLocales, resolveCanonicalRepo);
      if (ok) accepted++;
    }
    if (accepted === 0) {
      return jsonResponse({ error: "No valid events" }, 400);
    }
    maybePruneEventDedup(env.DB, ctx);
    return new Response(null, { status: 204 });
  } catch (err) {
    console.error("[api/e] D1 error:", err);
    return new Response(null, { status: 204 });
  }
}

function enumerateDateRange(start: string, end: string): string[] {
  const dates: string[] = [];
  const startMs = Date.parse(`${start}T00:00:00Z`);
  const endMs = Date.parse(`${end}T00:00:00Z`);
  if (!Number.isFinite(startMs) || !Number.isFinite(endMs) || startMs > endMs) {
    return dates;
  }
  for (let ms = startMs; ms <= endMs; ms += 86_400_000) {
    dates.push(new Date(ms).toISOString().slice(0, 10));
    if (dates.length >= MAX_RANGE_DAYS) break;
  }
  return dates;
}

function resolveDateRange(url: URL): { start: string; end: string; dates: string[] } {
  const rawStart = url.searchParams.get("start")?.trim() || "";
  const rawEnd = url.searchParams.get("end")?.trim() || "";

  if (DATE_RE.test(rawStart) && DATE_RE.test(rawEnd)) {
    const startMs = Date.parse(`${rawStart}T00:00:00Z`);
    const endMs = Date.parse(`${rawEnd}T00:00:00Z`);
    if (Number.isFinite(startMs) && Number.isFinite(endMs) && startMs <= endMs) {
      const spanDays = Math.floor((endMs - startMs) / 86_400_000) + 1;
      const clampedStart =
        spanDays > MAX_RANGE_DAYS
          ? new Date(endMs - (MAX_RANGE_DAYS - 1) * 86_400_000).toISOString().slice(0, 10)
          : rawStart;
      const dates = enumerateDateRange(clampedStart, rawEnd);
      if (dates.length > 0) {
        return { start: clampedStart, end: rawEnd, dates };
      }
    }
  }

  const rawDays = Number.parseInt(url.searchParams.get("days") || "30", 10);
  const days = Number.isFinite(rawDays) ? Math.min(Math.max(rawDays, 1), MAX_RANGE_DAYS) : 30;
  const end = utcDateString(0);
  const start = utcDateString(-(days - 1));
  return { start, end, dates: enumerateDateRange(start, end) };
}

interface CoverageRow {
  min_date: string | null;
}

interface DailyTrafficRow {
  date: string;
  uv: number;
  pv: number;
  desktop_uv: number;
  desktop_pv: number;
}

interface TrafficLocaleRow {
  locale: string;
  uv: number;
  pv: number;
  desktop_uv: number;
  desktop_pv: number;
}

interface TrafficRepoRow {
  repo_slug: string;
  uv: number;
  pv: number;
  desktop_uv: number;
  desktop_pv: number;
}

interface AdDailyRow {
  date: string;
  kind: string;
  eligible_views: number;
  impressions: number;
  unique_impressions: number;
  clicks: number;
  unique_clicks: number;
}

interface AdItemRow {
  item_id: string;
  kind: string;
  slot: string;
  eligible_views: number;
  impressions: number;
  unique_impressions: number;
  clicks: number;
  unique_clicks: number;
}

interface AdLocaleRow {
  locale: string;
  kind: string;
  eligible_views: number;
  impressions: number;
  unique_impressions: number;
  clicks: number;
  unique_clicks: number;
}

interface AdRepoRow {
  repo_slug: string;
  locale: string;
  item_id: string;
  kind: string;
  eligible_views: number;
  impressions: number;
  unique_impressions: number;
  clicks: number;
  unique_clicks: number;
}

interface FunnelDailyRow {
  date: string;
  event_name: string;
  count: number;
  unique_count: number;
}

interface FunnelDetailRow {
  event_name: string;
  locale: string;
  target_key: string;
  count: number;
  unique_count: number;
}

interface AcqDailyRow {
  date: string;
  sessions: number;
  views: number;
}

interface AcqChannelRow {
  source: string;
  medium: string;
  campaign: string;
  sessions: number;
  views: number;
}

interface AcqEntryRow {
  entry_type: string;
  sessions: number;
  views: number;
}

export async function handleInternalMetricsRequest(
  request: Request,
  url: URL,
  env: AnalyticsEnv,
  supportedLocales: Set<string>,
): Promise<Response> {
  if (request.method !== "GET") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }
  if (!isAuthorizedMetricsAdmin(request, env)) {
    return jsonResponse({ error: "Unauthorized" }, 401);
  }
  if (!env.DB) {
    return jsonResponse({ error: "Database not configured" }, 503);
  }

  const { start, end, dates } = resolveDateRange(url);
  const rawLocale = url.searchParams.get("locale")?.trim().toLowerCase() || "";
  const localeFilter = rawLocale && supportedLocales.has(rawLocale) ? rawLocale : null;
  const rawItem = url.searchParams.get("item_id")?.trim() || "";
  const itemFilter = rawItem && VALID_ITEM_ID_RE.test(rawItem) ? rawItem : null;

  const localeWhere = localeFilter ? " AND locale = ?" : "";
  const localeParams = localeFilter ? [localeFilter] : [];
  const itemWhere = itemFilter ? " AND item_id = ?" : "";
  const itemParams = itemFilter ? [itemFilter] : [];

  try {
    const [
      desktopCovRes,
      adCovRes,
      funnelCovRes,
      acqCovRes,
      trafficDailyRes,
      trafficLocaleRes,
      trafficTopReposRes,
      adDailyRes,
      ctaDailyRes,
      adByItemRes,
      adByLocaleRes,
      adTopReposRes,
      adAllItemsRes,
      funnelDailyRes,
      funnelDetailRes,
      missingLangDetailRes,
      acqDailyRes,
      acqByChannelRes,
      acqByEntryRes,
    ] = await env.DB.batch([
      env.DB.prepare("SELECT MIN(date) AS min_date FROM daily_stats WHERE desktop_pv > 0"),
      env.DB.prepare("SELECT MIN(date) AS min_date FROM daily_ad_stats"),
      env.DB.prepare("SELECT MIN(date) AS min_date FROM daily_funnel_stats"),
      env.DB.prepare("SELECT MIN(date) AS min_date FROM daily_acquisition_stats"),

      env.DB.prepare(
        `SELECT date, SUM(uv) AS uv, SUM(pv) AS pv, SUM(desktop_uv) AS desktop_uv, SUM(desktop_pv) AS desktop_pv
         FROM daily_stats
         WHERE date >= ? AND date <= ?${localeWhere}
         GROUP BY date
         ORDER BY date ASC`,
      ).bind(start, end, ...localeParams),

      env.DB.prepare(
        `SELECT locale, SUM(uv) AS uv, SUM(pv) AS pv, SUM(desktop_uv) AS desktop_uv, SUM(desktop_pv) AS desktop_pv
         FROM daily_stats
         WHERE date >= ? AND date <= ?${localeWhere}
         GROUP BY locale
         ORDER BY pv DESC`,
      ).bind(start, end, ...localeParams),

      env.DB.prepare(
        `SELECT repo_slug, SUM(uv) AS uv, SUM(pv) AS pv, SUM(desktop_uv) AS desktop_uv, SUM(desktop_pv) AS desktop_pv
         FROM daily_stats
         WHERE date >= ? AND date <= ?${localeWhere}
         GROUP BY repo_slug
         ORDER BY pv DESC
         LIMIT 100`,
      ).bind(start, end, ...localeParams),

      env.DB.prepare(
        `SELECT date, kind,
           SUM(eligible_views) AS eligible_views,
           SUM(impressions) AS impressions,
           SUM(unique_impressions) AS unique_impressions,
           SUM(clicks) AS clicks,
           SUM(unique_clicks) AS unique_clicks
         FROM daily_ad_stats
         WHERE date >= ? AND date <= ? AND kind = 'sponsor'${localeWhere}${itemWhere}
         GROUP BY date, kind
         ORDER BY date ASC`,
      ).bind(start, end, ...localeParams, ...itemParams),

      env.DB.prepare(
        `SELECT date, kind,
           SUM(eligible_views) AS eligible_views,
           SUM(impressions) AS impressions,
           SUM(unique_impressions) AS unique_impressions,
           SUM(clicks) AS clicks,
           SUM(unique_clicks) AS unique_clicks
         FROM daily_ad_stats
         WHERE date >= ? AND date <= ? AND kind IN ('cta_empty', 'cta_header')${localeWhere}
         GROUP BY date, kind
         ORDER BY date ASC`,
      ).bind(start, end, ...localeParams),

      env.DB.prepare(
        `SELECT item_id, kind, slot,
           SUM(eligible_views) AS eligible_views,
           SUM(impressions) AS impressions,
           SUM(unique_impressions) AS unique_impressions,
           SUM(clicks) AS clicks,
           SUM(unique_clicks) AS unique_clicks
         FROM daily_ad_stats
         WHERE date >= ? AND date <= ?${localeWhere}${itemWhere}
         GROUP BY item_id, kind, slot
         ORDER BY impressions DESC, eligible_views DESC`,
      ).bind(start, end, ...localeParams, ...itemParams),

      env.DB.prepare(
        `SELECT locale, kind,
           SUM(eligible_views) AS eligible_views,
           SUM(impressions) AS impressions,
           SUM(unique_impressions) AS unique_impressions,
           SUM(clicks) AS clicks,
           SUM(unique_clicks) AS unique_clicks
         FROM daily_ad_stats
         WHERE date >= ? AND date <= ?${localeWhere}${itemWhere}
         GROUP BY locale, kind
         ORDER BY impressions DESC, eligible_views DESC`,
      ).bind(start, end, ...localeParams, ...itemParams),

      env.DB.prepare(
        `SELECT repo_slug, locale, item_id, kind,
           SUM(eligible_views) AS eligible_views,
           SUM(impressions) AS impressions,
           SUM(unique_impressions) AS unique_impressions,
           SUM(clicks) AS clicks,
           SUM(unique_clicks) AS unique_clicks
         FROM daily_ad_stats
         WHERE date >= ? AND date <= ?${localeWhere}${itemWhere}
         GROUP BY repo_slug, locale, item_id, kind
         ORDER BY clicks DESC, impressions DESC, eligible_views DESC
         LIMIT 100`,
      ).bind(start, end, ...localeParams, ...itemParams),

      env.DB.prepare("SELECT DISTINCT item_id, kind FROM daily_ad_stats ORDER BY kind ASC, item_id ASC"),

      env.DB.prepare(
        `SELECT date, event_name, SUM(count) AS count, SUM(unique_count) AS unique_count
         FROM daily_funnel_stats
         WHERE date >= ? AND date <= ?${localeWhere}
         GROUP BY date, event_name
         ORDER BY date ASC`,
      ).bind(start, end, ...localeParams),

      env.DB.prepare(
        `SELECT event_name, locale, target_key, SUM(count) AS count, SUM(unique_count) AS unique_count
         FROM daily_funnel_stats
         WHERE date >= ? AND date <= ? AND event_name != 'missing_lang'${localeWhere}
         GROUP BY event_name, locale, target_key
         ORDER BY count DESC
         LIMIT 200`,
      ).bind(start, end, ...localeParams),

      env.DB.prepare(
        `SELECT event_name, locale, target_key, SUM(count) AS count, SUM(unique_count) AS unique_count
         FROM daily_funnel_stats
         WHERE date >= ? AND date <= ? AND event_name = 'missing_lang'${localeWhere}
         GROUP BY event_name, locale, target_key
         ORDER BY count DESC
         LIMIT 50`,
      ).bind(start, end, ...localeParams),

      env.DB.prepare(
        `SELECT date, SUM(sessions) AS sessions, SUM(views) AS views
         FROM daily_acquisition_stats
         WHERE date >= ? AND date <= ?${localeWhere}
         GROUP BY date
         ORDER BY date ASC`,
      ).bind(start, end, ...localeParams),

      env.DB.prepare(
        `SELECT source, medium, campaign, SUM(sessions) AS sessions, SUM(views) AS views
         FROM daily_acquisition_stats
         WHERE date >= ? AND date <= ?${localeWhere}
         GROUP BY source, medium, campaign
         ORDER BY sessions DESC, views DESC
         LIMIT 100`,
      ).bind(start, end, ...localeParams),

      env.DB.prepare(
        `SELECT entry_type, SUM(sessions) AS sessions, SUM(views) AS views
         FROM daily_acquisition_stats
         WHERE date >= ? AND date <= ?${localeWhere}
         GROUP BY entry_type
         ORDER BY sessions DESC`,
      ).bind(start, end, ...localeParams),
    ]);

    const coverageSince = {
      desktop: (desktopCovRes.results?.[0] as CoverageRow | undefined)?.min_date || null,
      ad: (adCovRes.results?.[0] as CoverageRow | undefined)?.min_date || null,
      funnel: (funnelCovRes.results?.[0] as CoverageRow | undefined)?.min_date || null,
      acquisition: (acqCovRes.results?.[0] as CoverageRow | undefined)?.min_date || null,
    };

    const seriesMap = new Map<
      string,
      {
        date: string;
        repo_uv: number;
        repo_pv: number;
        desktop_uv: number;
        desktop_pv: number;
        sponsor_eligible: number;
        sponsor_impressions: number;
        sponsor_unique_impressions: number;
        sponsor_clicks: number;
        sponsor_unique_clicks: number;
        cta_eligible: number;
        cta_impressions: number;
        cta_clicks: number;
        advertise_views: number;
        advertise_copy_email: number;
        advertise_mailto_click: number;
        external_sessions: number;
        external_views: number;
      }
    >();

    for (const d of dates) {
      seriesMap.set(d, {
        date: d,
        repo_uv: 0,
        repo_pv: 0,
        desktop_uv: 0,
        desktop_pv: 0,
        sponsor_eligible: 0,
        sponsor_impressions: 0,
        sponsor_unique_impressions: 0,
        sponsor_clicks: 0,
        sponsor_unique_clicks: 0,
        cta_eligible: 0,
        cta_impressions: 0,
        cta_clicks: 0,
        advertise_views: 0,
        advertise_copy_email: 0,
        advertise_mailto_click: 0,
        external_sessions: 0,
        external_views: 0,
      });
    }

    let totalUv = 0;
    let totalPv = 0;
    let totalDesktopUv = 0;
    let totalDesktopPv = 0;
    let desktopTrackedUv = 0;
    let desktopTrackedPv = 0;

    for (const row of (trafficDailyRes.results || []) as DailyTrafficRow[]) {
      const uv = Number(row.uv) || 0;
      const pv = Number(row.pv) || 0;
      const dUv = Number(row.desktop_uv) || 0;
      const dPv = Number(row.desktop_pv) || 0;
      totalUv += uv;
      totalPv += pv;
      totalDesktopUv += dUv;
      totalDesktopPv += dPv;
      if (dPv > 0) {
        desktopTrackedUv += uv;
        desktopTrackedPv += pv;
      }
      const bucket = seriesMap.get(row.date);
      if (bucket) {
        bucket.repo_uv = uv;
        bucket.repo_pv = pv;
        bucket.desktop_uv = dUv;
        bucket.desktop_pv = dPv;
      }
    }

    const sponsorTotals = {
      eligible_views: 0,
      impressions: 0,
      unique_impressions: 0,
      clicks: 0,
      unique_clicks: 0,
    };
    const ctaTotals = {
      eligible_views: 0,
      impressions: 0,
      unique_impressions: 0,
      clicks: 0,
      unique_clicks: 0,
      by_kind: {
        cta_empty: { eligible_views: 0, impressions: 0, clicks: 0 },
        cta_header: { eligible_views: 0, impressions: 0, clicks: 0 },
      },
    };

    for (const row of (adDailyRes.results || []) as AdDailyRow[]) {
      const eligible = Number(row.eligible_views) || 0;
      const imp = Number(row.impressions) || 0;
      const uniqImp = Number(row.unique_impressions) || 0;
      const clk = Number(row.clicks) || 0;
      const uniqClk = Number(row.unique_clicks) || 0;
      const bucket = seriesMap.get(row.date);

      sponsorTotals.eligible_views += eligible;
      sponsorTotals.impressions += imp;
      sponsorTotals.unique_impressions += uniqImp;
      sponsorTotals.clicks += clk;
      sponsorTotals.unique_clicks += uniqClk;
      if (bucket) {
        bucket.sponsor_eligible += eligible;
        bucket.sponsor_impressions += imp;
        bucket.sponsor_unique_impressions += uniqImp;
        bucket.sponsor_clicks += clk;
        bucket.sponsor_unique_clicks += uniqClk;
      }
    }

    for (const row of (ctaDailyRes.results || []) as AdDailyRow[]) {
      const eligible = Number(row.eligible_views) || 0;
      const imp = Number(row.impressions) || 0;
      const uniqImp = Number(row.unique_impressions) || 0;
      const clk = Number(row.clicks) || 0;
      const uniqClk = Number(row.unique_clicks) || 0;
      const bucket = seriesMap.get(row.date);

      if (row.kind === "cta_empty" || row.kind === "cta_header") {
        ctaTotals.eligible_views += eligible;
        ctaTotals.impressions += imp;
        ctaTotals.unique_impressions += uniqImp;
        ctaTotals.clicks += clk;
        ctaTotals.unique_clicks += uniqClk;
        ctaTotals.by_kind[row.kind].eligible_views += eligible;
        ctaTotals.by_kind[row.kind].impressions += imp;
        ctaTotals.by_kind[row.kind].clicks += clk;
        if (bucket) {
          bucket.cta_eligible += eligible;
          bucket.cta_impressions += imp;
          bucket.cta_clicks += clk;
        }
      }
    }

    const funnelTotals: Record<string, { count: number; unique_count: number }> = {
      advertise_view: { count: 0, unique_count: 0 },
      advertise_copy_email: { count: 0, unique_count: 0 },
      advertise_mailto_click: { count: 0, unique_count: 0 },
      missing_lang: { count: 0, unique_count: 0 },
      add_repo_submit: { count: 0, unique_count: 0 },
      add_repo_accepted: { count: 0, unique_count: 0 },
      ai_cta_click: { count: 0, unique_count: 0 },
    };

    for (const row of (funnelDailyRes.results || []) as FunnelDailyRow[]) {
      const c = Number(row.count) || 0;
      const uc = Number(row.unique_count) || 0;
      if (funnelTotals[row.event_name]) {
        funnelTotals[row.event_name].count += c;
        funnelTotals[row.event_name].unique_count += uc;
      }
      const bucket = seriesMap.get(row.date);
      if (bucket) {
        if (row.event_name === "advertise_view") bucket.advertise_views += c;
        else if (row.event_name === "advertise_copy_email") bucket.advertise_copy_email += c;
        else if (row.event_name === "advertise_mailto_click") bucket.advertise_mailto_click += c;
      }
    }

    let totalExtSessions = 0;
    let totalExtViews = 0;
    for (const row of (acqDailyRes.results || []) as AcqDailyRow[]) {
      const s = Number(row.sessions) || 0;
      const v = Number(row.views) || 0;
      totalExtSessions += s;
      totalExtViews += v;
      const bucket = seriesMap.get(row.date);
      if (bucket) {
        bucket.external_sessions = s;
        bucket.external_views = v;
      }
    }

    const advertiseSourcesMap = new Map<
      string,
      { target_key: string; locale: string; views: number; copy_email: number; mailto_click: number }
    >();
    const missingLangList: Array<{
      repo_slug: string;
      requested_lang: string;
      fallback_locale: string;
      count: number;
      unique_count: number;
    }> = [];
    const aiCtaMap = new Map<string, { action: string; count: number; unique_count: number }>();
    const addRepoMap = new Map<string, { outcome: string; submits: number; accepted: number }>();

    for (const row of (funnelDetailRes.results || []) as FunnelDetailRow[]) {
      const count = Number(row.count) || 0;
      const uniqueCount = Number(row.unique_count) || 0;
      if (
        row.event_name === "advertise_view" ||
        row.event_name === "advertise_copy_email" ||
        row.event_name === "advertise_mailto_click"
      ) {
        const key = `${row.locale}||${row.target_key}`;
        const prev = advertiseSourcesMap.get(key) || {
          target_key: row.target_key,
          locale: row.locale,
          views: 0,
          copy_email: 0,
          mailto_click: 0,
        };
        if (row.event_name === "advertise_view") prev.views += count;
        if (row.event_name === "advertise_copy_email") prev.copy_email += count;
        if (row.event_name === "advertise_mailto_click") prev.mailto_click += count;
        advertiseSourcesMap.set(key, prev);
      } else if (row.event_name === "ai_cta_click") {
        const prev = aiCtaMap.get(row.target_key) || { action: row.target_key, count: 0, unique_count: 0 };
        prev.count += count;
        prev.unique_count += uniqueCount;
        aiCtaMap.set(row.target_key, prev);
      } else if (row.event_name === "add_repo_submit" || row.event_name === "add_repo_accepted") {
        const prev = addRepoMap.get(row.target_key) || { outcome: row.target_key, submits: 0, accepted: 0 };
        if (row.event_name === "add_repo_submit") prev.submits += count;
        if (row.event_name === "add_repo_accepted") prev.accepted += count;
        addRepoMap.set(row.target_key, prev);
      }
    }

    for (const row of (missingLangDetailRes.results || []) as FunnelDetailRow[]) {
      const [repoSlug, reqLang] = row.target_key.split("|");
      if (repoSlug && reqLang) {
        missingLangList.push({
          repo_slug: repoSlug,
          requested_lang: reqLang,
          fallback_locale: row.locale,
          count: Number(row.count) || 0,
          unique_count: Number(row.unique_count) || 0,
        });
      }
    }

    const advertiseContactIntents =
      funnelTotals.advertise_copy_email.count + funnelTotals.advertise_mailto_click.count;

    const payload = {
      meta: {
        generated_at: new Date().toISOString(),
        timezone: "UTC",
        today_utc: utcDateString(0),
        range: { start, end, days: dates.length },
        filters: { locale: localeFilter, item_id: itemFilter },
        coverage_since: coverageSince,
        schema_definitions: {
          timezone: "All daily buckets use UTC calendar dates (YYYY-MM-DD), aligned with daily_stats.",
          geo_exclusion:
            "Country/IP geo dimensions are intentionally omitted because mainland China developer users commonly browse via VPNs; use locale + desktop viewport instead.",
          desktop_viewport:
            "window.innerWidth >= 1024px (historical desktop traffic baseline; actual wide-desktop >=1400px rail ad inventory is measured via slot eligible_views). desktop_pv_share is computed only across days where desktop_pv > 0 to avoid historical zero dilution.",
          eligible_views:
            "Page loads where a given ad or sponsor-CTA slot was mounted and visible in the current viewport.",
          impressions:
            "MRC viewable impressions: slot >= 50% visible in viewport for >= 1000ms while document is visible, deduplicated once per page load. Viewability = impressions / eligible_views.",
          unique_counts:
            "Daily per-visitor deduplicated counts via salted SHA-256(IP|UA|UTC_date|salt), zero cookies, bot-filtered.",
          ctr: "clicks / impressions (4-decimal ratio; multiply by 100 for percentage).",
          external_acquisition:
            "Captures external referrers (excluding zdoc.app) and UTM-tagged landings only; direct/internal traffic is intentionally excluded to avoid duplicating Cloudflare Web Analytics.",
        },
      },
      summary: {
        traffic: {
          repo_uv: totalUv,
          repo_pv: totalPv,
          desktop_uv: totalDesktopUv,
          desktop_pv: totalDesktopPv,
          desktop_pv_share: safeRate(totalDesktopPv, desktopTrackedPv),
          desktop_uv_share: safeRate(totalDesktopUv, desktopTrackedUv),
        },
        sponsor_ads: {
          ...sponsorTotals,
          viewability_rate: safeRate(sponsorTotals.impressions, sponsorTotals.eligible_views),
          ctr: safeRate(sponsorTotals.clicks, sponsorTotals.impressions),
          unique_ctr: safeRate(sponsorTotals.unique_clicks, sponsorTotals.unique_impressions),
        },
        sponsor_cta: {
          ...ctaTotals,
          viewability_rate: safeRate(ctaTotals.impressions, ctaTotals.eligible_views),
          ctr: safeRate(ctaTotals.clicks, ctaTotals.impressions),
        },
        advertise_funnel: {
          cta_impressions: ctaTotals.impressions,
          cta_clicks: ctaTotals.clicks,
          advertise_views: funnelTotals.advertise_view.count,
          advertise_unique_views: funnelTotals.advertise_view.unique_count,
          copy_email_clicks: funnelTotals.advertise_copy_email.count,
          copy_email_unique: funnelTotals.advertise_copy_email.unique_count,
          mailto_clicks: funnelTotals.advertise_mailto_click.count,
          mailto_unique: funnelTotals.advertise_mailto_click.unique_count,
          total_contact_intents: advertiseContactIntents,
          cta_to_page_rate: safeRate(funnelTotals.advertise_view.count, ctaTotals.clicks),
          page_to_contact_rate: safeRate(advertiseContactIntents, funnelTotals.advertise_view.count),
        },
        acquisition: {
          external_sessions: totalExtSessions,
          external_views: totalExtViews,
        },
        growth: {
          missing_lang_hits: funnelTotals.missing_lang.count,
          missing_lang_unique: funnelTotals.missing_lang.unique_count,
          add_repo_submits: funnelTotals.add_repo_submit.count,
          add_repo_accepted: funnelTotals.add_repo_accepted.count,
          add_repo_accept_rate: safeRate(
            funnelTotals.add_repo_accepted.count,
            funnelTotals.add_repo_submit.count,
          ),
          ai_cta_clicks: funnelTotals.ai_cta_click.count,
          ai_cta_unique: funnelTotals.ai_cta_click.unique_count,
        },
      },
      daily_series: Array.from(seriesMap.values()),
      ads: {
        available_items: (adAllItemsRes.results || []) as Array<{ item_id: string; kind: string }>,
        by_item: ((adByItemRes.results || []) as AdItemRow[]).map((r) => {
          const eligible = Number(r.eligible_views) || 0;
          const imp = Number(r.impressions) || 0;
          const uniqImp = Number(r.unique_impressions) || 0;
          const clk = Number(r.clicks) || 0;
          const uniqClk = Number(r.unique_clicks) || 0;
          return {
            item_id: r.item_id,
            kind: r.kind,
            slot: r.slot,
            eligible_views: eligible,
            impressions: imp,
            unique_impressions: uniqImp,
            clicks: clk,
            unique_clicks: uniqClk,
            viewability_rate: safeRate(imp, eligible),
            ctr: safeRate(clk, imp),
            unique_ctr: safeRate(uniqClk, uniqImp),
          };
        }),
        by_locale: ((adByLocaleRes.results || []) as AdLocaleRow[]).map((r) => {
          const eligible = Number(r.eligible_views) || 0;
          const imp = Number(r.impressions) || 0;
          const clk = Number(r.clicks) || 0;
          return {
            locale: r.locale,
            kind: r.kind,
            eligible_views: eligible,
            impressions: imp,
            unique_impressions: Number(r.unique_impressions) || 0,
            clicks: clk,
            unique_clicks: Number(r.unique_clicks) || 0,
            viewability_rate: safeRate(imp, eligible),
            ctr: safeRate(clk, imp),
          };
        }),
        top_repos: ((adTopReposRes.results || []) as AdRepoRow[]).map((r) => {
          const eligible = Number(r.eligible_views) || 0;
          const imp = Number(r.impressions) || 0;
          const clk = Number(r.clicks) || 0;
          return {
            repo_slug: r.repo_slug,
            locale: r.locale,
            item_id: r.item_id,
            kind: r.kind,
            eligible_views: eligible,
            impressions: imp,
            unique_impressions: Number(r.unique_impressions) || 0,
            clicks: clk,
            unique_clicks: Number(r.unique_clicks) || 0,
            viewability_rate: safeRate(imp, eligible),
            ctr: safeRate(clk, imp),
          };
        }),
      },
      funnel: {
        advertise_sources: Array.from(advertiseSourcesMap.values()).sort(
          (a, b) => b.views + b.copy_email + b.mailto_click - (a.views + a.copy_email + a.mailto_click),
        ),
        missing_lang_top: missingLangList.sort((a, b) => b.count - a.count).slice(0, 50),
        ai_cta_breakdown: Array.from(aiCtaMap.values()).sort((a, b) => b.count - a.count),
        add_repo_outcomes: Array.from(addRepoMap.values()).sort((a, b) => b.submits - a.submits),
      },
      acquisition: {
        by_channel: ((acqByChannelRes.results || []) as AcqChannelRow[]).map((r) => ({
          source: r.source,
          medium: r.medium,
          campaign: r.campaign,
          sessions: Number(r.sessions) || 0,
          views: Number(r.views) || 0,
        })),
        by_entry_type: ((acqByEntryRes.results || []) as AcqEntryRow[]).map((r) => ({
          entry_type: r.entry_type,
          sessions: Number(r.sessions) || 0,
          views: Number(r.views) || 0,
        })),
      },
      traffic: {
        by_locale: ((trafficLocaleRes.results || []) as TrafficLocaleRow[]).map((r) => ({
          locale: r.locale,
          uv: Number(r.uv) || 0,
          pv: Number(r.pv) || 0,
          desktop_uv: Number(r.desktop_uv) || 0,
          desktop_pv: Number(r.desktop_pv) || 0,
        })),
        top_repos: ((trafficTopReposRes.results || []) as TrafficRepoRow[]).map((r) => ({
          repo_slug: r.repo_slug,
          uv: Number(r.uv) || 0,
          pv: Number(r.pv) || 0,
          desktop_uv: Number(r.desktop_uv) || 0,
          desktop_pv: Number(r.desktop_pv) || 0,
        })),
      },
    };

    return jsonResponse(payload);
  } catch (err) {
    console.error("[api/internal/metrics] D1 error:", err);
    return jsonResponse({ error: "Metrics query failed" }, 500);
  }
}

function shiftUtcDate(dateStr: string, offsetDays: number): string {
  const ms = Date.parse(`${dateStr}T00:00:00Z`);
  return new Date(ms + offsetDays * 86_400_000).toISOString().slice(0, 10);
}

function resolveTrafficDateRange(url: URL): {
  start: string;
  end: string;
  dates: string[];
  excludeToday: boolean;
  includesToday: boolean;
  todayUtc: string;
} {
  const todayUtc = utcDateString(0);
  const excludeToday =
    url.searchParams.get("exclude_today") === "1" || url.searchParams.get("exclude_today") === "true";

  const rawStart = url.searchParams.get("start")?.trim() || "";
  const rawEnd = url.searchParams.get("end")?.trim() || "";

  if (DATE_RE.test(rawStart) && DATE_RE.test(rawEnd)) {
    const effectiveEnd = excludeToday && rawEnd >= todayUtc ? shiftUtcDate(todayUtc, -1) : rawEnd;
    const startMs = Date.parse(`${rawStart}T00:00:00Z`);
    const endMs = Date.parse(`${effectiveEnd}T00:00:00Z`);
    if (Number.isFinite(startMs) && Number.isFinite(endMs) && startMs <= endMs) {
      const spanDays = Math.floor((endMs - startMs) / 86_400_000) + 1;
      const clampedStart =
        spanDays > MAX_RANGE_DAYS ? shiftUtcDate(effectiveEnd, -(MAX_RANGE_DAYS - 1)) : rawStart;
      const dates = enumerateDateRange(clampedStart, effectiveEnd);
      if (dates.length > 0) {
        return {
          start: clampedStart,
          end: effectiveEnd,
          dates,
          excludeToday,
          includesToday: clampedStart <= todayUtc && effectiveEnd >= todayUtc,
          todayUtc,
        };
      }
    }
  }

  const rawDays = Number.parseInt(url.searchParams.get("days") || "30", 10);
  const days = Number.isFinite(rawDays) ? Math.min(Math.max(rawDays, 1), MAX_RANGE_DAYS) : 30;
  const end = excludeToday ? shiftUtcDate(todayUtc, -1) : todayUtc;
  const start = shiftUtcDate(end, -(days - 1));
  return {
    start,
    end,
    dates: enumerateDateRange(start, end),
    excludeToday,
    includesToday: !excludeToday,
    todayUtc,
  };
}

function getIsoWeekStart(dateStr: string): string {
  const d = new Date(`${dateStr}T00:00:00Z`);
  const day = d.getUTCDay(); // 0=Sun..6=Sat
  const diffToMonday = day === 0 ? -6 : 1 - day;
  d.setUTCDate(d.getUTCDate() + diffToMonday);
  return d.toISOString().slice(0, 10);
}

interface PrevPeriodRow {
  uv: number;
  pv: number;
}

interface OnlineNowRow {
  online_now: number;
}

interface ActiveReposRow {
  active_repos: number;
}

export async function handleInternalTrafficRequest(
  request: Request,
  url: URL,
  env: AnalyticsEnv,
  supportedLocales: Set<string>,
): Promise<Response> {
  if (request.method !== "GET") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }
  if (!isAuthorizedMetricsAdmin(request, env)) {
    return jsonResponse({ error: "Unauthorized" }, 401);
  }
  if (!env.DB) {
    return jsonResponse({ error: "Database not configured" }, 503);
  }

  const { start, end, dates, excludeToday, includesToday, todayUtc } = resolveTrafficDateRange(url);
  const days = dates.length;
  const prevEnd = shiftUtcDate(start, -1);
  const prevStart = shiftUtcDate(start, -days);

  const rawLocale = url.searchParams.get("locale")?.trim().toLowerCase() || "";
  const localeFilter = rawLocale && supportedLocales.has(rawLocale) ? rawLocale : null;
  const localeWhere = localeFilter ? " AND locale = ?" : "";
  const localeParams = localeFilter ? [localeFilter] : [];

  const onlineCutoffSec = Math.floor(Date.now() / 1000) - 300;
  const onlineDateMin = utcDateString(-1);

  const runQueries = async (includeDesktopCols: boolean) => {
    const desktopSelect = includeDesktopCols
      ? "SUM(desktop_uv) AS desktop_uv, SUM(desktop_pv) AS desktop_pv"
      : "0 AS desktop_uv, 0 AS desktop_pv";
    const desktopCovSql = includeDesktopCols
      ? "SELECT MIN(date) AS min_date FROM daily_stats WHERE desktop_pv > 0"
      : "SELECT NULL AS min_date";

    return env.DB!.batch([
      env.DB!.prepare("SELECT MIN(date) AS min_date FROM daily_stats"),
      env.DB!.prepare(desktopCovSql),
      env.DB!.prepare(
        `SELECT COUNT(DISTINCT visitor_hash) AS online_now
         FROM uv_dedup
         WHERE date >= ? AND last_seen >= ?${localeWhere}`,
      ).bind(onlineDateMin, onlineCutoffSec, ...localeParams),
      env.DB!.prepare(
        `SELECT COUNT(DISTINCT repo_slug) AS active_repos
         FROM daily_stats
         WHERE date >= ? AND date <= ?${localeWhere}`,
      ).bind(start, end, ...localeParams),
      env.DB!.prepare(
        `SELECT COALESCE(SUM(uv), 0) AS uv, COALESCE(SUM(pv), 0) AS pv
         FROM daily_stats
         WHERE date >= ? AND date <= ?${localeWhere}`,
      ).bind(prevStart, prevEnd, ...localeParams),
      env.DB!.prepare(
        `SELECT date, SUM(uv) AS uv, SUM(pv) AS pv, ${desktopSelect}
         FROM daily_stats
         WHERE date >= ? AND date <= ?${localeWhere}
         GROUP BY date
         ORDER BY date ASC`,
      ).bind(start, end, ...localeParams),
      env.DB!.prepare(
        `SELECT locale, SUM(uv) AS uv, SUM(pv) AS pv, ${desktopSelect}
         FROM daily_stats
         WHERE date >= ? AND date <= ?${localeWhere}
         GROUP BY locale
         ORDER BY pv DESC`,
      ).bind(start, end, ...localeParams),
      env.DB!.prepare(
        `SELECT repo_slug, SUM(uv) AS uv, SUM(pv) AS pv, ${desktopSelect}
         FROM daily_stats
         WHERE date >= ? AND date <= ?${localeWhere}
         GROUP BY repo_slug
         ORDER BY pv DESC
         LIMIT 100`,
      ).bind(start, end, ...localeParams),
    ]);
  };

  try {
    let results: D1Result<unknown>[];
    try {
      results = await runQueries(true);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (!/no such column/i.test(msg)) {
        throw err;
      }
      results = await runQueries(false);
    }

    const [
      firstStatRes,
      desktopCovRes,
      onlineRes,
      activeReposRes,
      prevRes,
      dailyRes,
      localeRes,
      topReposRes,
    ] = results;

    const firstStatDate = (firstStatRes.results?.[0] as CoverageRow | undefined)?.min_date || null;
    const desktopSince = (desktopCovRes.results?.[0] as CoverageRow | undefined)?.min_date || null;
    const onlineNow = Number((onlineRes.results?.[0] as OnlineNowRow | undefined)?.online_now) || 0;
    const activeRepos = Number((activeReposRes.results?.[0] as ActiveReposRow | undefined)?.active_repos) || 0;
    const prevRow = (prevRes.results?.[0] as PrevPeriodRow | undefined) || { uv: 0, pv: 0 };
    const prevUv = Number(prevRow.uv) || 0;
    const prevPv = Number(prevRow.pv) || 0;

    const seriesMap = new Map<
      string,
      { date: string; uv: number; pv: number; desktop_uv: number; desktop_pv: number; is_today: boolean }
    >();
    for (const d of dates) {
      seriesMap.set(d, {
        date: d,
        uv: 0,
        pv: 0,
        desktop_uv: 0,
        desktop_pv: 0,
        is_today: d === todayUtc,
      });
    }

    let totalUv = 0;
    let totalPv = 0;
    let totalDesktopUv = 0;
    let totalDesktopPv = 0;
    let desktopTrackedUv = 0;
    let desktopTrackedPv = 0;

    for (const row of (dailyRes.results || []) as DailyTrafficRow[]) {
      const uv = Number(row.uv) || 0;
      const pv = Number(row.pv) || 0;
      const dUv = Number(row.desktop_uv) || 0;
      const dPv = Number(row.desktop_pv) || 0;
      totalUv += uv;
      totalPv += pv;
      totalDesktopUv += dUv;
      totalDesktopPv += dPv;
      if (dPv > 0) {
        desktopTrackedUv += uv;
        desktopTrackedPv += pv;
      }
      const bucket = seriesMap.get(row.date);
      if (bucket) {
        bucket.uv = uv;
        bucket.pv = pv;
        bucket.desktop_uv = dUv;
        bucket.desktop_pv = dPv;
      }
    }

    const dailySeries = Array.from(seriesMap.values());

    // Weekly aggregation (Monday-start UTC weeks)
    const weekMap = new Map<
      string,
      {
        week_start: string;
        week_end: string;
        days_count: number;
        uv: number;
        pv: number;
        desktop_uv: number;
        desktop_pv: number;
      }
    >();
    for (const day of dailySeries) {
      const wk = getIsoWeekStart(day.date);
      const prev = weekMap.get(wk);
      if (!prev) {
        weekMap.set(wk, {
          week_start: day.date,
          week_end: day.date,
          days_count: 1,
          uv: day.uv,
          pv: day.pv,
          desktop_uv: day.desktop_uv,
          desktop_pv: day.desktop_pv,
        });
      } else {
        prev.week_end = day.date;
        prev.days_count += 1;
        prev.uv += day.uv;
        prev.pv += day.pv;
        prev.desktop_uv += day.desktop_uv;
        prev.desktop_pv += day.desktop_pv;
      }
    }
    const weeklySeries = Array.from(weekMap.values());

    const byLocale = ((localeRes.results || []) as TrafficLocaleRow[]).map((r) => {
      const uv = Number(r.uv) || 0;
      const pv = Number(r.pv) || 0;
      const dUv = Number(r.desktop_uv) || 0;
      const dPv = Number(r.desktop_pv) || 0;
      return {
        locale: r.locale,
        uv,
        pv,
        uv_share: safeRate(uv, totalUv),
        pv_share: safeRate(pv, totalPv),
        desktop_uv: dUv,
        desktop_pv: dPv,
      };
    });

    const topRepos = ((topReposRes.results || []) as TrafficRepoRow[]).map((r) => {
      const uv = Number(r.uv) || 0;
      const pv = Number(r.pv) || 0;
      return {
        repo_slug: r.repo_slug,
        uv,
        pv,
        pv_share: safeRate(pv, totalPv),
        desktop_uv: Number(r.desktop_uv) || 0,
        desktop_pv: Number(r.desktop_pv) || 0,
      };
    });

    const top10Pv = topRepos.slice(0, 10).reduce((acc, r) => acc + r.pv, 0);
    const growthComparable = Boolean(firstStatDate && prevStart >= firstStatDate && prevPv > 0 && prevUv > 0);
    const uvGrowthRate = growthComparable ? Math.round(((totalUv - prevUv) / prevUv) * 10000) / 10000 : null;
    const pvGrowthRate = growthComparable ? Math.round(((totalPv - prevPv) / prevPv) * 10000) / 10000 : null;

    return jsonResponse({
      meta: {
        generated_at: new Date().toISOString(),
        timezone: "UTC",
        today_utc: todayUtc,
        range: { start, end, days, exclude_today: excludeToday, includes_today: includesToday },
        previous_range: { start: prevStart, end: prevEnd, days },
        filters: { locale: localeFilter },
        coverage_since: {
          first_stat_date: firstStatDate,
          desktop: desktopSince,
        },
        schema_definitions: {
          timezone: "All daily buckets use UTC+0 calendar dates (YYYY-MM-DD), rolling over at 08:00 Beijing Time.",
          uv: "Sum of per-day x per-repo x per-locale deduplicated reader counts (salted SHA-256 of IP|UA|UTC_date, bot-filtered, cookie-free).",
          pv: "Total repository README document views across indexed pages.",
          growth_rate:
            "Period-over-period growth ((current - previous) / previous). Returned as null when historical coverage does not span the full comparison window.",
          desktop_viewport:
            "window.innerWidth >= 1024px (desktop sidebar visible). desktop_pv_share is computed only across days where desktop_pv > 0.",
          online_now: "Unique readers active within the last 5 minutes across indexed repository pages.",
        },
      },
      summary: {
        uv: totalUv,
        pv: totalPv,
        avg_daily_uv: days > 0 ? Math.round(totalUv / days) : 0,
        avg_daily_pv: days > 0 ? Math.round(totalPv / days) : 0,
        pages_per_uv: totalUv > 0 ? Math.round((totalPv / totalUv) * 100) / 100 : null,
        desktop_uv: totalDesktopUv,
        desktop_pv: totalDesktopPv,
        desktop_uv_share: safeRate(totalDesktopUv, desktopTrackedUv),
        desktop_pv_share: safeRate(totalDesktopPv, desktopTrackedPv),
        online_now: onlineNow,
        active_repos: activeRepos,
        top10_pv_share: safeRate(top10Pv, totalPv),
        prev_uv: prevUv,
        prev_pv: prevPv,
        growth_comparable: growthComparable,
        uv_growth_rate: uvGrowthRate,
        pv_growth_rate: pvGrowthRate,
      },
      daily_series: dailySeries,
      weekly_series: weeklySeries,
      by_locale: byLocale,
      top_repos: topRepos,
    });
  } catch (err) {
    console.error("[api/internal/traffic] D1 error:", err);
    return jsonResponse({ error: "Traffic query failed" }, 500);
  }
}

interface TrendingBucketDailyRow {
  date: string;
  bucket: string;
  count: number;
  unique_count: number;
}

interface TrendingBucketLocaleRow {
  locale: string;
  bucket: string;
  count: number;
  unique_count: number;
}

interface MissingLangLocaleRow {
  req_lang: string;
  count: number;
  unique_count: number;
}

interface TrendingRepoEventRow {
  event_name: string;
  target_key: string;
  count: number;
  unique_count: number;
}

interface TrendingPrevRow {
  event_name: string;
  count: number;
  unique_count: number;
}

interface TrendingAcqRow {
  source: string;
  medium: string;
  campaign: string;
  sessions: number;
  views: number;
}

interface RepoReadRow {
  repo_slug: string;
  uv: number;
  pv: number;
}

export async function handleInternalTrendingRequest(
  request: Request,
  url: URL,
  env: AnalyticsEnv,
  supportedLocales: Set<string>,
): Promise<Response> {
  if (request.method !== "GET") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }
  if (!isAuthorizedMetricsAdmin(request, env)) {
    return jsonResponse({ error: "Unauthorized" }, 401);
  }
  if (!env.DB) {
    return jsonResponse({ error: "Database not configured" }, 503);
  }

  const { start, end, dates, excludeToday, includesToday, todayUtc } = resolveTrafficDateRange(url);
  const days = dates.length;
  const prevEnd = shiftUtcDate(start, -1);
  const prevStart = shiftUtcDate(start, -days);

  const rawLocale = url.searchParams.get("locale")?.trim().toLowerCase() || "";
  const localeFilter = rawLocale && supportedLocales.has(rawLocale) ? rawLocale : null;
  const localeWhere = localeFilter ? " AND locale = ?" : "";
  const localeParams = localeFilter ? [localeFilter] : [];

  const bucketExpr = `CASE
    WHEN event_name = 'trending_view' THEN 'view'
    WHEN event_name = 'trending_click_zdoc' THEN 'zdoc'
    WHEN event_name = 'trending_click_github' AND target_key LIKE '%|1' THEN 'gh_has'
    ELSE 'gh_no'
  END`;

  try {
    const [
      coverageRes,
      prevRes,
      dailyRes,
      localeRes,
      missingLangRes,
      repoClickRes,
      repoReadRes,
      acqRes,
    ] = await env.DB.batch([
      env.DB.prepare(
        `SELECT MIN(date) AS min_date
         FROM daily_funnel_stats
         WHERE event_name IN ('trending_view', 'trending_click_zdoc', 'trending_click_github')`,
      ),
      env.DB.prepare(
        `SELECT event_name, SUM(count) AS count, SUM(unique_count) AS unique_count
         FROM daily_funnel_stats
         WHERE date >= ? AND date <= ?
           AND event_name IN ('trending_view', 'trending_click_zdoc', 'trending_click_github')${localeWhere}
         GROUP BY event_name`,
      ).bind(prevStart, prevEnd, ...localeParams),
      env.DB.prepare(
        `SELECT date, ${bucketExpr} AS bucket, SUM(count) AS count, SUM(unique_count) AS unique_count
         FROM daily_funnel_stats
         WHERE date >= ? AND date <= ?
           AND event_name IN ('trending_view', 'trending_click_zdoc', 'trending_click_github')${localeWhere}
         GROUP BY date, bucket
         ORDER BY date ASC`,
      ).bind(start, end, ...localeParams),
      env.DB.prepare(
        `SELECT locale, ${bucketExpr} AS bucket, SUM(count) AS count, SUM(unique_count) AS unique_count
         FROM daily_funnel_stats
         WHERE date >= ? AND date <= ?
           AND event_name IN ('trending_view', 'trending_click_zdoc', 'trending_click_github')${localeWhere}
         GROUP BY locale, bucket`,
      ).bind(start, end, ...localeParams),
      env.DB.prepare(
        `SELECT SUBSTR(target_key, INSTR(target_key, '|') + 1) AS req_lang,
                SUM(count) AS count,
                SUM(unique_count) AS unique_count
         FROM daily_funnel_stats
         WHERE date >= ? AND date <= ?
           AND event_name = 'missing_lang'
           AND INSTR(target_key, '|') > 0
         GROUP BY req_lang`,
      ).bind(start, end),
      env.DB.prepare(
        `SELECT event_name, target_key, SUM(count) AS count, SUM(unique_count) AS unique_count
         FROM daily_funnel_stats
         WHERE date >= ? AND date <= ?
           AND event_name IN ('trending_click_zdoc', 'trending_click_github')${localeWhere}
         GROUP BY event_name, target_key`,
      ).bind(start, end, ...localeParams),
      env.DB.prepare(
        `SELECT repo_slug, SUM(uv) AS uv, SUM(pv) AS pv
         FROM daily_stats
         WHERE date >= ? AND date <= ?${localeWhere}
         GROUP BY repo_slug`,
      ).bind(start, end, ...localeParams),
      env.DB.prepare(
        `SELECT source, medium, campaign, SUM(sessions) AS sessions, SUM(views) AS views
         FROM daily_acquisition_stats
         WHERE date >= ? AND date <= ? AND entry_type = 'trending'${localeWhere}
         GROUP BY source, medium, campaign
         ORDER BY sessions DESC, views DESC
         LIMIT 20`,
      ).bind(start, end, ...localeParams),
    ]);

    const firstTrendingDate = (coverageRes.results?.[0] as CoverageRow | undefined)?.min_date || null;

    let prevPv = 0;
    let prevUv = 0;
    let prevZdocClicks = 0;
    for (const row of (prevRes.results || []) as TrendingPrevRow[]) {
      if (row.event_name === "trending_view") {
        prevPv += Number(row.count) || 0;
        prevUv += Number(row.unique_count) || 0;
      } else if (row.event_name === "trending_click_zdoc") {
        prevZdocClicks += Number(row.count) || 0;
      }
    }

    const dailyMap = new Map<
      string,
      {
        date: string;
        pv: number;
        uv: number;
        zdoc_clicks: number;
        github_clicks_has_zdoc: number;
        github_clicks_no_zdoc: number;
        is_today: boolean;
      }
    >();
    for (const d of dates) {
      dailyMap.set(d, {
        date: d,
        pv: 0,
        uv: 0,
        zdoc_clicks: 0,
        github_clicks_has_zdoc: 0,
        github_clicks_no_zdoc: 0,
        is_today: d === todayUtc,
      });
    }

    let totalPv = 0;
    let totalUv = 0;
    let totalZdocClicks = 0;
    let totalZdocUniqueClicks = 0;
    let totalGhHasZdoc = 0;
    let totalGhNoZdoc = 0;

    for (const row of (dailyRes.results || []) as TrendingBucketDailyRow[]) {
      const cnt = Number(row.count) || 0;
      const uniq = Number(row.unique_count) || 0;
      const bucket = dailyMap.get(row.date);
      if (row.bucket === "view") {
        totalPv += cnt;
        totalUv += uniq;
        if (bucket) {
          bucket.pv += cnt;
          bucket.uv += uniq;
        }
      } else if (row.bucket === "zdoc") {
        totalZdocClicks += cnt;
        totalZdocUniqueClicks += uniq;
        if (bucket) bucket.zdoc_clicks += cnt;
      } else if (row.bucket === "gh_has") {
        totalGhHasZdoc += cnt;
        if (bucket) bucket.github_clicks_has_zdoc += cnt;
      } else if (row.bucket === "gh_no") {
        totalGhNoZdoc += cnt;
        if (bucket) bucket.github_clicks_no_zdoc += cnt;
      }
    }

    const missingLangMap = new Map<string, { count: number; unique_count: number }>();
    for (const row of (missingLangRes.results || []) as MissingLangLocaleRow[]) {
      const lang = (row.req_lang || "").trim().toLowerCase();
      if (!supportedLocales.has(lang)) continue;
      missingLangMap.set(lang, {
        count: Number(row.count) || 0,
        unique_count: Number(row.unique_count) || 0,
      });
    }

    const localeMap = new Map<
      string,
      {
        locale: string;
        pv: number;
        uv: number;
        zdoc_clicks: number;
        zdoc_unique_clicks: number;
        github_clicks_has_zdoc: number;
        github_clicks_no_zdoc: number;
        missing_lang_requests: number;
        missing_lang_unique: number;
      }
    >();

    const targetLocales = localeFilter ? [localeFilter] : Array.from(supportedLocales);
    for (const loc of targetLocales) {
      const miss = missingLangMap.get(loc);
      localeMap.set(loc, {
        locale: loc,
        pv: 0,
        uv: 0,
        zdoc_clicks: 0,
        zdoc_unique_clicks: 0,
        github_clicks_has_zdoc: 0,
        github_clicks_no_zdoc: 0,
        missing_lang_requests: miss?.count || 0,
        missing_lang_unique: miss?.unique_count || 0,
      });
    }

    for (const row of (localeRes.results || []) as TrendingBucketLocaleRow[]) {
      const entry = localeMap.get(row.locale);
      if (!entry) continue;
      const cnt = Number(row.count) || 0;
      const uniq = Number(row.unique_count) || 0;
      if (row.bucket === "view") {
        entry.pv += cnt;
        entry.uv += uniq;
      } else if (row.bucket === "zdoc") {
        entry.zdoc_clicks += cnt;
        entry.zdoc_unique_clicks += uniq;
      } else if (row.bucket === "gh_has") {
        entry.github_clicks_has_zdoc += cnt;
      } else if (row.bucket === "gh_no") {
        entry.github_clicks_no_zdoc += cnt;
      }
    }

    const byLocale = Array.from(localeMap.values())
      .map((r) => {
        const ghTotal = r.github_clicks_has_zdoc + r.github_clicks_no_zdoc;
        const zdocVsGhTotal = r.zdoc_clicks + r.github_clicks_has_zdoc;
        return {
          ...r,
          github_clicks: ghTotal,
          uv_share: safeRate(r.uv, totalUv),
          zdoc_ctr: safeRate(r.zdoc_clicks, r.pv),
          zdoc_capture_rate: safeRate(r.zdoc_clicks, zdocVsGhTotal),
        };
      })
      .sort((a, b) => b.uv - a.uv || b.pv - a.pv || b.missing_lang_requests - a.missing_lang_requests);

    const repoReadMap = new Map<string, { repo_slug: string; uv: number; pv: number }>();
    for (const row of (repoReadRes.results || []) as RepoReadRow[]) {
      repoReadMap.set(row.repo_slug.toLowerCase(), {
        repo_slug: row.repo_slug,
        uv: Number(row.uv) || 0,
        pv: Number(row.pv) || 0,
      });
    }

    const repoClickMap = new Map<
      string,
      {
        repo_slug: string;
        zdoc_clicks: number;
        zdoc_unique_clicks: number;
        github_clicks_has_zdoc: number;
        github_clicks_no_zdoc: number;
      }
    >();

    for (const row of (repoClickRes.results || []) as TrendingRepoEventRow[]) {
      const cnt = Number(row.count) || 0;
      const uniq = Number(row.unique_count) || 0;
      let slug = row.target_key;
      let hasZdoc = false;

      if (row.event_name === "trending_click_github") {
        const pipeIdx = row.target_key.lastIndexOf("|");
        if (pipeIdx > 0) {
          slug = row.target_key.slice(0, pipeIdx);
          hasZdoc = row.target_key.slice(pipeIdx + 1) === "1";
        }
      }

      const key = slug.toLowerCase();
      const canonicalFromRead = repoReadMap.get(key)?.repo_slug;
      let entry = repoClickMap.get(key);
      if (!entry) {
        entry = {
          repo_slug: canonicalFromRead || slug,
          zdoc_clicks: 0,
          zdoc_unique_clicks: 0,
          github_clicks_has_zdoc: 0,
          github_clicks_no_zdoc: 0,
        };
        repoClickMap.set(key, entry);
      } else if (row.event_name === "trending_click_zdoc") {
        entry.repo_slug = slug;
      }

      if (row.event_name === "trending_click_zdoc") {
        entry.zdoc_clicks += cnt;
        entry.zdoc_unique_clicks += uniq;
      } else if (hasZdoc) {
        entry.github_clicks_has_zdoc += cnt;
      } else {
        entry.github_clicks_no_zdoc += cnt;
      }
    }

    const topRepos = Array.from(repoClickMap.values())
      .map((r) => {
        const readStats = repoReadMap.get(r.repo_slug.toLowerCase());
        const githubClicks = r.github_clicks_has_zdoc + r.github_clicks_no_zdoc;
        const totalClicks = r.zdoc_clicks + githubClicks;
        return {
          ...r,
          github_clicks: githubClicks,
          total_clicks: totalClicks,
          zdoc_capture_rate: safeRate(r.zdoc_clicks, r.zdoc_clicks + r.github_clicks_has_zdoc),
          site_repo_uv: readStats?.uv || 0,
          site_repo_pv: readStats?.pv || 0,
        };
      })
      .sort((a, b) => b.zdoc_clicks - a.zdoc_clicks || b.total_clicks - a.total_clicks || b.site_repo_uv - a.site_repo_uv)
      .slice(0, 100);

    const acquisition = ((acqRes.results || []) as TrendingAcqRow[]).map((r) => ({
      source: r.source,
      medium: r.medium,
      campaign: r.campaign,
      sessions: Number(r.sessions) || 0,
      views: Number(r.views) || 0,
    }));

    const totalGhClicks = totalGhHasZdoc + totalGhNoZdoc;
    const totalClicks = totalZdocClicks + totalGhClicks;
    const growthComparable = Boolean(firstTrendingDate && prevStart >= firstTrendingDate && prevPv > 0 && prevUv > 0);
    const uvGrowthRate = growthComparable ? Math.round(((totalUv - prevUv) / prevUv) * 10000) / 10000 : null;
    const zdocClickGrowthRate =
      growthComparable && prevZdocClicks > 0
        ? Math.round(((totalZdocClicks - prevZdocClicks) / prevZdocClicks) * 10000) / 10000
        : null;

    const zhLocale = localeMap.get("zh");

    const repoReads: Record<string, { uv: number; pv: number }> = {};
    for (const [slugKey, stats] of repoReadMap.entries()) {
      repoReads[slugKey] = { uv: stats.uv, pv: stats.pv };
    }

    return jsonResponse({
      meta: {
        generated_at: new Date().toISOString(),
        timezone: "UTC",
        today_utc: todayUtc,
        range: { start, end, days, exclude_today: excludeToday, includes_today: includesToday },
        previous_range: { start: prevStart, end: prevEnd, days },
        filters: { locale: localeFilter },
        coverage_since: firstTrendingDate,
      },
      summary: {
        pv: totalPv,
        uv: totalUv,
        avg_daily_uv: days > 0 ? Math.round(totalUv / days) : 0,
        zh_uv: zhLocale?.uv || 0,
        zh_uv_share: safeRate(zhLocale?.uv || 0, totalUv),
        zdoc_clicks: totalZdocClicks,
        zdoc_unique_clicks: totalZdocUniqueClicks,
        github_clicks: totalGhClicks,
        github_clicks_has_zdoc: totalGhHasZdoc,
        github_clicks_no_zdoc: totalGhNoZdoc,
        total_clicks: totalClicks,
        zdoc_ctr: safeRate(totalZdocClicks, totalPv),
        total_ctr: safeRate(totalClicks, totalPv),
        zdoc_capture_rate: safeRate(totalZdocClicks, totalZdocClicks + totalGhHasZdoc),
        prev_uv: prevUv,
        prev_pv: prevPv,
        prev_zdoc_clicks: prevZdocClicks,
        growth_comparable: growthComparable,
        uv_growth_rate: uvGrowthRate,
        zdoc_click_growth_rate: zdocClickGrowthRate,
      },
      daily_series: Array.from(dailyMap.values()),
      by_locale: byLocale,
      top_repos: topRepos,
      repo_reads: repoReads,
      acquisition,
    });
  } catch (err) {
    console.error("[api/internal/trending] D1 error:", err);
    return jsonResponse({ error: "Trending query failed" }, 500);
  }
}
