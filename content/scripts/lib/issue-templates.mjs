/**
 * Pure Issue parsing and polite comment templates for local onboarding & triage.
 */

import {
  LANG_DISPLAY_NAMES,
  MIN_README_BYTES,
  SLUG_RE,
  SUPPORTED_LANGS,
  SUPPORTED_LANG_SET,
} from "./readme-utils.mjs";

export const GITHUB_OWNER = process.env.ZDOC_GITHUB_OWNER?.trim() || "zdocapp";
export const GITHUB_REPO = process.env.ZDOC_GITHUB_REPO?.trim() || "zdoc-app";

export const LABEL_REQUEST = "repo-request";
export const LABEL_APPROVED = "approved";
export const LABEL_NEEDS_INFO = "needs-info";
export const LABEL_HUMAN_REVIEW = "needs-human-review";
export const LABEL_REJECTED = "rejected";
export const LABEL_ONBOARD_FAILED = "onboard-failed";

export function isValidSlug(s) {
  const lower = String(s || "").toLowerCase();
  return SLUG_RE.test(s) && lower !== "owner/repo" && lower !== `${GITHUB_OWNER}/${GITHUB_REPO}`.toLowerCase();
}

export function extractSlugFromIssue(titleRaw, bodyRaw) {
  const title = (titleRaw || "").trim();
  const body = bodyRaw || "";

  const cleanedTitle = title.replace(/^\[(?:Add Repo|Onboard Failed)\]\s*/i, "").trim().replace(/\.git$/, "");
  if (isValidSlug(cleanedTitle)) return cleanedTitle;

  const text = `${title}\n${body}`;
  const urlRe =
    /https?:\/\/(?:www\.)?(?:github\.com|zdoc\.app|readme-i18n\.com)\/(?:(?:de|en|es|fr|ja|ko|pt|ru|zh)\/)?([A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?)\/([A-Za-z0-9._-]{1,100})/gi;
  for (const m of text.matchAll(urlRe)) {
    const candidate = `${m[1]}/${m[2].replace(/\.git$/, "")}`;
    if (isValidSlug(candidate)) return candidate;
  }

  for (const line of text.split(/\r?\n/).map((l) => l.trim())) {
    const cleaned = line.replace(/^\[(?:Add Repo|Onboard Failed)\]\s*/i, "").trim().replace(/\.git$/, "");
    if (isValidSlug(cleaned)) return cleaned;
  }
  return "";
}

export function extractIssueNotes(bodyRaw) {
  const body = String(bodyRaw || "").trim();
  if (!body) return "";
  if (/Auto-submitted via zdoc\.app/i.test(body)) return "";

  const notesMatch = body.match(/###\s*Notes(?:\s*\(Optional\))?\s*\r?\n+([\s\S]*?)(?:\r?\n###\s+|$)/i);
  if (notesMatch) {
    const extracted = notesMatch[1].trim();
    if (!extracted || /^_no response_$/i.test(extracted)) return "";
    return extracted.slice(0, 1000);
  }

  return body.slice(0, 1000);
}

export function buildNeedsInfoComment(reasonCode, context = {}) {
  const slug = context.canonicalSlug || context.requestedSlug || "";
  const addUrl = slug
    ? `https://zdoc.app/en/add?repo=${encodeURIComponent(slug)}`
    : "https://zdoc.app/en/add";

  switch (reasonCode) {
    case "missing_zdoc_link": {
      const lines = [
        `Thanks for submitting${slug ? ` **${slug}**` : " your repository"} to **zdoc.app**!`,
        "",
        "Before we can approve and publish multilingual README translations, the repository's official README must embed a `zdoc.app` translation link pointing to this repository.",
        "",
        `- Generate your ready-to-paste badge or language links here: ${addUrl}`,
      ];
      if (context.isFork) {
        const parentNote = context.parentSlug ? ` (upstream: \`${context.parentSlug}\`)` : "";
        lines.push(
          `- Since this is a fork${parentNote}, please make sure the embedded link points directly to \`${slug}\` rather than the upstream repository.`
        );
      }
      lines.push(
        "",
        "Once you add the link to your README, there is no need to open a new issue — our daily review will automatically re-check this issue and approve it."
      );
      return lines.join("\n");
    }
    case "no_readme":
    case "readme_too_short": {
      const sizeNote =
        typeof context.readmeBytes === "number"
          ? ` (currently ${context.readmeBytes} bytes)`
          : "";
      return [
        `Thanks for submitting${slug ? ` **${slug}**` : " your repository"} to **zdoc.app**!`,
        "",
        `We require a readable README file with at least ${MIN_README_BYTES} bytes of content${sizeNote} (plus an embedded \`zdoc.app\` link) so we can generate high-quality multilingual translations.`,
        "",
        `- Badge & link generator: ${addUrl}`,
        "",
        "Once your README is updated, there is no need to open a new issue — our daily review will automatically re-check this issue.",
      ].join("\n");
    }
    case "not_found":
    case "repo_unavailable": {
      return [
        `Thanks for submitting${slug ? ` **${slug}**` : " your repository"} to **zdoc.app**!`,
        "",
        "We could not access this repository via the GitHub API — it may not exist yet, or it may be private, archived, or disabled.",
        "",
        "Please make sure the repository is public and active, verify the `owner/repo` slug in this issue, and embed a `zdoc.app` link in its README. Our daily review will automatically re-check this issue once updated.",
      ].join("\n");
    }
    case "invalid_slug":
    default: {
      return [
        "Thanks for submitting a repository to **zdoc.app**!",
        "",
        "We could not find a valid GitHub `owner/repo` slug in this issue. Please update the issue title or description with the full repository URL (for example, `https://github.com/owner/repo`) and make sure its README embeds a `zdoc.app` link.",
        "",
        `- Badge & link generator: ${addUrl}`,
        "",
        "Our daily review will automatically re-check this issue once updated.",
      ].join("\n");
    }
  }
}

export function buildRejectedComment(slug, reason = "") {
  const safeReason = String(reason || "")
    .replace(/[\r\n]+/g, " ")
    .replace(/[`<>]/g, "")
    .trim()
    .slice(0, 240);

  const lines = [
    `Thanks for submitting${slug ? ` **${slug}**` : " your repository"} to **zdoc.app**.`,
    "",
    "After reviewing the repository, it does not currently meet our guidelines for open-source documentation indexing on zdoc.app.",
  ];
  if (safeReason) {
    lines.push("", `> ${safeReason}`);
  }
  lines.push(
    "",
    "If you believe this was a mistake or after the repository documentation is updated, feel free to reply here and a maintainer will take another look."
  );
  return lines.join("\n");
}

export function buildPublishedComment(canonicalSlug, publishedEntry, meta = null) {
  const sourceLang = SUPPORTED_LANG_SET.has(meta?.source?.lang) ? meta.source.lang : "en";
  const transLangs =
    meta?.translations && typeof meta.translations === "object"
      ? Object.keys(meta.translations).filter((l) => SUPPORTED_LANG_SET.has(l) && l !== sourceLang).sort()
      : Array.isArray(publishedEntry?.target_langs) && publishedEntry.target_langs.length > 0
        ? publishedEntry.target_langs.filter((l) => SUPPORTED_LANG_SET.has(l) && l !== sourceLang).sort()
        : SUPPORTED_LANGS.filter((l) => l !== sourceLang);

  const isPartial =
    Array.isArray(publishedEntry?.target_langs) &&
    publishedEntry.target_langs.length > 0 &&
    transLangs.length < SUPPORTED_LANGS.length - 1;

  // For full 8-language repos show key highlights (en/zh/ja/ko); for partial target_langs show exact translated locales (+ source).
  const displayLangs = isPartial
    ? [...new Set([sourceLang, ...transLangs])]
    : ["en", "zh", "ja", "ko"].filter((l) => l === sourceLang || transLangs.includes(l));

  const lines = [
    `🎉 **${canonicalSlug}** is now live on **zdoc.app**!`,
    "",
    ...displayLangs.map((lang) => {
      const label = LANG_DISPLAY_NAMES[lang] || lang;
      const suffix = isPartial && lang === sourceLang ? " (source)" : "";
      return `- ${label}${suffix}: https://zdoc.app/${lang}/${canonicalSlug}`;
    }),
    `- Badge snippet & language selector: https://zdoc.app/en/add?repo=${encodeURIComponent(canonicalSlug)}`,
    "",
    isPartial
      ? "Translations stay in sync with your upstream README on our daily update cycle. Need more languages? Just add the corresponding `zdoc.app` links to your README and they will be picked up automatically."
      : "Translations stay in sync with your upstream README on our daily update cycle.",
  ];

  return lines.join("\n");
}
