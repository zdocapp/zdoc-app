import type { Locale } from "@/i18n/config";

export type AdSlotId = "repo_rail_left" | "repo_rail_right";

export interface AdCampaign {
  id: string;
  slot: AdSlotId;
  imageUrl: string;
  imageAlt: string;
  title: string;
  description: string;
  href: string;
  /** Restrict to specific locales, or "all" for every locale (default: "all"). */
  locales?: Locale[] | "all";
  /** Only show on repositories that link back to zdoc.app (default: true). */
  requireZdocLink?: boolean;
  /** Master toggle for quick pause without deleting config (default: true). */
  enabled?: boolean;
  /** Optional inclusive UTC schedule bounds (YYYY-MM-DD or ISO-8601). */
  startAt?: string;
  endAt?: string;
}

export interface RepoAdSlots {
  left: AdCampaign[];
  right: AdCampaign[];
}

/**
 * Maximum ads rendered per side rail to keep sponsor presence minimal and respectful.
 * Recommended standard setup: 1 left + 1 right = 2 ads (bottom-left & bottom-right corners).
 * Upper capacity: 2 left + 2 right = 4 ads.
 */
export const MAX_ADS_PER_SLOT: Record<AdSlotId, number> = {
  repo_rail_left: 2,
  repo_rail_right: 2,
};

/**
 * Active direct-sold sponsor campaigns.
 * Keep empty when no paid campaigns are running — zero ad DOM will be emitted.
 */
export const ACTIVE_ADS: AdCampaign[] = [];

function makePreviewSvg(label: string, accent: string, bgStart: string, bgEnd: string): string {
  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 424 212">`,
    `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${bgStart}"/><stop offset="100%" stop-color="${bgEnd}"/></linearGradient></defs>`,
    `<rect width="424" height="212" fill="url(#g)"/>`,
    `<circle cx="364" cy="46" r="64" fill="${accent}" fill-opacity="0.16"/>`,
    `<circle cx="58" cy="184" r="50" fill="${accent}" fill-opacity="0.12"/>`,
    `<rect x="26" y="32" width="70" height="9" rx="4.5" fill="${accent}" fill-opacity="0.45"/>`,
    `<rect x="26" y="52" width="176" height="11" rx="5.5" fill="#ffffff" fill-opacity="0.86"/>`,
    `<rect x="26" y="72" width="128" height="8" rx="4" fill="#ffffff" fill-opacity="0.42"/>`,
    `<text x="26" y="182" fill="#ffffff" fill-opacity="0.7" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="15" font-weight="600">${label}</text>`,
    `</svg>`,
  ].join("");
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function buildPreviewAds(mode: string, locale: Locale): AdCampaign[] {
  const isZh = locale === "zh";
  const right1: AdCampaign = {
    id: "preview-right-1",
    slot: "repo_rail_right",
    imageUrl: makePreviewSvg("RIGHT BOTTOM #1 · 212px", "#58a6ff", "#161b22", "#1f2937"),
    imageAlt: "Right rail sponsor preview 1",
    title: isZh ? "CloudDev GPU 算力平台" : "CloudDev GPU Compute",
    description: isZh
      ? "按秒计费的 A100 / H100 实例，新用户首月立减 50%。"
      : "Per-second GPU instances for open-source AI workloads.",
    href: "https://zdoc.app",
    locales: "all",
    requireZdocLink: false,
  };
  const left1: AdCampaign = {
    id: "preview-left-1",
    slot: "repo_rail_left",
    imageUrl: makePreviewSvg("LEFT BOTTOM #1 · 212px", "#3fb950", "#0f172a", "#1e293b"),
    imageAlt: "Left rail sponsor preview 1",
    title: isZh ? "EdgeDB 托管数据库" : "EdgeDB Managed Cloud",
    description: isZh
      ? "全球边缘只读副本 + 零停机迁移，个人开发者免费。"
      : "Global read replicas with zero-downtime migrations.",
    href: "https://zdoc.app",
    locales: "all",
    requireZdocLink: false,
  };
  const left2: AdCampaign = {
    id: "preview-left-2",
    slot: "repo_rail_left",
    imageUrl: makePreviewSvg("LEFT BOTTOM #2 · 212px", "#f0883e", "#1c1917", "#292524"),
    imageAlt: "Left rail sponsor preview 2",
    title: isZh ? "TraceKit 轻量可观测性" : "TraceKit Observability",
    description: isZh
      ? "一行 SDK 接入全链路日志与告警，定价透明可控。"
      : "Drop-in logs, traces, and alerts with flat pricing.",
    href: "https://zdoc.app",
    locales: "all",
    requireZdocLink: false,
  };
  const right2: AdCampaign = {
    id: "preview-right-2",
    slot: "repo_rail_right",
    imageUrl: makePreviewSvg("RIGHT BOTTOM #2 · 212px", "#f778ba", "#1e1b4b", "#312e81"),
    imageAlt: "Right rail sponsor preview 2",
    title: isZh ? "DocShip API 文档托管" : "DocShip API Docs",
    description: isZh
      ? "从 OpenAPI 自动生成交互式文档，支持自定义域名。"
      : "Generate interactive API references from OpenAPI.",
    href: "https://zdoc.app",
    locales: "all",
    requireZdocLink: false,
  };

  if (mode === "1") return [right1];
  if (mode === "2") return [left1, right1];
  if (mode === "4") return [left1, left2, right1, right2];
  return [];
}

const DATE_ONLY_RE = /^\d{4}-\d{2}-\d{2}$/;

function parseScheduleBound(raw: string, bound: "start" | "end"): number {
  const trimmed = raw.trim();
  if (DATE_ONLY_RE.test(trimmed)) {
    return Date.parse(bound === "start" ? `${trimmed}T00:00:00.000Z` : `${trimmed}T23:59:59.999Z`);
  }
  return Date.parse(trimmed);
}

function isCampaignActive(ad: AdCampaign, locale: Locale, hasZdocLink: boolean, nowMs: number): boolean {
  if (ad.enabled === false) return false;
  if (ad.requireZdocLink !== false && !hasZdocLink) return false;
  if (ad.locales && ad.locales !== "all" && !ad.locales.includes(locale)) return false;

  if (ad.startAt) {
    const startMs = parseScheduleBound(ad.startAt, "start");
    if (!Number.isNaN(startMs) && nowMs < startMs) return false;
  }
  if (ad.endAt) {
    const endMs = parseScheduleBound(ad.endAt, "end");
    if (!Number.isNaN(endMs) && nowMs > endMs) return false;
  }

  return true;
}

export function getAdsForRepo(options: { locale: Locale; hasZdocLink: boolean }): RepoAdSlots {
  const { locale, hasZdocLink } = options;
  const previewMode = typeof process !== "undefined" ? (process.env.ZDOC_AD_PREVIEW || "").trim() : "";
  const sourceList = previewMode ? buildPreviewAds(previewMode, locale) : ACTIVE_ADS;
  const nowMs = Date.now();

  const slots: RepoAdSlots = {
    left: [],
    right: [],
  };

  for (const ad of sourceList) {
    if (!isCampaignActive(ad, locale, hasZdocLink, nowMs)) continue;
    if (ad.slot === "repo_rail_left" && slots.left.length < MAX_ADS_PER_SLOT.repo_rail_left) {
      slots.left.push(ad);
    } else if (ad.slot === "repo_rail_right" && slots.right.length < MAX_ADS_PER_SLOT.repo_rail_right) {
      slots.right.push(ad);
    }
  }

  return slots;
}
