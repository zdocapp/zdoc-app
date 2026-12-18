/**
 * Shared README & language utilities for content/scripts/*.
 * Pure functions with zero filesystem or network I/O.
 */

export const SUPPORTED_LANGS = ["de", "en", "es", "fr", "ja", "ko", "pt", "ru", "zh"];
export const SUPPORTED_LANG_SET = new Set(SUPPORTED_LANGS);

export const LANG_DISPLAY_NAMES = {
  de: "Deutsch",
  en: "English",
  es: "Español",
  fr: "Français",
  ja: "日本語",
  ko: "한국어",
  pt: "Português",
  ru: "Русский",
  zh: "简体中文",
};

export const MIN_README_BYTES = 500;
export const README_EXCERPT_CHARS = 4000;
export const SLUG_RE = /^([A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?)\/([A-Za-z0-9._-]{1,100})$/;

const LATIN_STOPWORDS = {
  en: new Set([
    "the", "and", "for", "with", "this", "that", "from", "your", "are", "you",
    "can", "use", "using", "install", "run", "build", "how", "more", "all", "into",
    "will", "not",
  ]),
  de: new Set([
    "und", "der", "die", "das", "für", "mit", "ist", "ein", "eine", "nicht",
    "oder", "auf", "aus", "wird", "werden", "sind", "kann", "über", "auch", "zum",
  ]),
  fr: new Set([
    "les", "des", "pour", "avec", "dans", "une", "est", "vous", "sur", "par",
    "nous", "sont", "plus", "tout", "cette", "être", "faire", "peut", "aux", "qui",
  ]),
  es: new Set([
    "los", "las", "para", "con", "una", "por", "del", "que", "como", "más",
    "este", "esta", "son", "puede", "desde", "sobre", "entre", "todos", "hacer", "usar",
  ]),
  pt: new Set([
    "não", "para", "com", "uma", "por", "dos", "das", "que", "como", "mais",
    "você", "este", "esta", "são", "pode", "sobre", "também", "entre", "todos", "usar",
  ]),
};

export function escapeRegex(str) {
  return String(str || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function readmeContainsRepoZdocLink(readmeText, owner, repo) {
  const re = new RegExp(
    `https?:\\/\\/(?:www\\.)?(?:zdoc\\.app|readme-i18n\\.com)\\/(?:(?:de|en|es|fr|ja|ko|pt|ru|zh)\\/)?${escapeRegex(owner)}\\/${escapeRegex(repo)}(?:[/?#)\\]"'\\s>|]|$)`,
    "i"
  );
  return re.test(String(readmeText || ""));
}

/**
 * Extracts distinct zdoc.app / readme-i18n.com URLs present in a README for diagnostic reporting
 * (for example, when an author links to the zdoc.app homepage or another repo path instead of
 * `https://zdoc.app/{lang}/{owner}/{repo}`).
 */
export function extractZdocUrlsFromReadme(readmeText, maxCount = 3) {
  const text = String(readmeText || "");
  const re = /https?:\/\/(?:www\.)?(?:zdoc\.app|readme-i18n\.com)(?:\/[^\s)\]"'<>|`\\]*)?/gi;
  const seen = new Set();
  const urls = [];

  for (const m of text.matchAll(re)) {
    const cleaned = m[0].replace(/[.,;:!?]+$/, "").slice(0, 160);
    if (!cleaned) continue;
    const key = cleaned.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    urls.push(cleaned);
    if (urls.length >= maxCount) break;
  }

  return urls;
}

/**
 * Heuristic initial source.lang detector across all 9 supported languages.
 * Strips fenced code blocks, inline code, URLs, HTML tags, and markdown link targets before scoring.
 */
export function guessSourceLang(markdown) {
  const cleaned = String(markdown || "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/~~~[\s\S]*?~~~/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\]\([^)]*\)/g, " ");

  const kana = (cleaned.match(/[\u3040-\u30ff]/g) || []).length;
  const hangul = (cleaned.match(/[\uac00-\ud7af]/g) || []).length;
  const cyrillic = (cleaned.match(/[\u0400-\u04ff]/g) || []).length;
  const han = (cleaned.match(/[\u4e00-\u9fff]/g) || []).length;
  const latin = (cleaned.match(/[A-Za-z]/g) || []).length;

  if (kana >= 20) return "ja";
  if (hangul >= 20) return "ko";
  if (cyrillic >= 40) return "ru";
  if (han >= 40 && han * 3 >= latin) return "zh";

  const words = cleaned.toLowerCase().match(/\p{L}+/gu) || [];
  if (words.length < 15) return "en";

  const scores = { en: 0, de: 0, fr: 0, es: 0, pt: 0 };
  for (const w of words) {
    if (LATIN_STOPWORDS.en.has(w)) scores.en++;
    if (LATIN_STOPWORDS.de.has(w)) scores.de++;
    if (LATIN_STOPWORDS.fr.has(w)) scores.fr++;
    if (LATIN_STOPWORDS.es.has(w)) scores.es++;
    if (LATIN_STOPWORDS.pt.has(w)) scores.pt++;
  }

  scores.de += Math.min(8, (cleaned.match(/[äöüßÄÖÜ]/g) || []).length);
  scores.es += Math.min(8, (cleaned.match(/[ñÑ¿¡]/g) || []).length * 2);
  scores.pt += Math.min(8, (cleaned.match(/[ãõÃÕ]/g) || []).length * 2);
  scores.fr += Math.min(6, (cleaned.match(/[œŒêëîïûùàè]/g) || []).length);

  let bestNonEn = "de";
  for (const lang of ["de", "fr", "es", "pt"]) {
    if (scores[lang] > scores[bestNonEn]) bestNonEn = lang;
  }
  if (scores[bestNonEn] >= 6 && scores[bestNonEn] > scores.en * 1.15) {
    return bestNonEn;
  }
  return "en";
}

/**
 * Extracts supported locale codes embedded in zdoc.app / readme-i18n.com links for the given repo slug(s).
 * Unsupported locale codes (e.g. `it`, `vi`, `zh-CN`) are ignored.
 */
export function extractEmbeddedLangsFromReadme(readmeText, slugs) {
  const text = String(readmeText || "");
  const slugList = Array.isArray(slugs) ? slugs : [slugs];
  const uniqueSlugs = [...new Set(slugList.filter((s) => typeof s === "string" && s.includes("/")))];
  const found = new Set();

  for (const slug of uniqueSlugs) {
    const [owner, repo] = slug.split("/");
    if (!owner || !repo) continue;
    const re = new RegExp(
      `https?:\\/\\/(?:www\\.)?(?:zdoc\\.app|readme-i18n\\.com)\\/([a-zA-Z-]+)\\/${escapeRegex(owner)}\\/${escapeRegex(repo)}(?:[/?#)\\]"'\\s>|]|$)`,
      "gi"
    );
    for (const m of text.matchAll(re)) {
      const lang = m[1].toLowerCase();
      if (SUPPORTED_LANG_SET.has(lang)) {
        found.add(lang);
      }
    }
  }

  return [...found].sort();
}

/**
 * Resolves the normalized `target_langs` subset to store in registry.json.
 * - Excludes `sourceLang`.
 * - Returns `null` (meaning all 8 target languages) when empty or when all 8 targets are already covered.
 */
export function resolveTargetLangs(embeddedLangs, sourceLang) {
  const validSource = SUPPORTED_LANG_SET.has(sourceLang) ? sourceLang : "en";
  const allTargets = SUPPORTED_LANGS.filter((l) => l !== validSource);
  const filtered = [...new Set((embeddedLangs || []).filter((l) => SUPPORTED_LANG_SET.has(l) && l !== validSource))].sort();
  if (filtered.length === 0 || filtered.length >= allTargets.length) {
    return null;
  }
  return filtered;
}

const NATIVE_LANG_PATTERNS = {
  de: {
    filename: /^readme[._-]?(?:de(?:[._-]?(?:de|at|ch))?|german|deutsch)\.md$/i,
    path: /(?:^|\/)(?:readme[._-]?(?:de(?:[._-]?(?:de|at|ch))?|german|deutsch)\.md|(?:de|de[-_]de)\/readme\.md)$/i,
  },
  en: {
    filename: /^readme[._-]?(?:en(?:[._-]?(?:us|gb))?|english)\.md$/i,
    path: /(?:^|\/)(?:readme[._-]?(?:en(?:[._-]?(?:us|gb))?|english)\.md|(?:en|en[-_]us)\/readme\.md)$/i,
  },
  es: {
    filename: /^readme[._-]?(?:es(?:[._-]?(?:es|mx|419))?|spanish|espanol|español)\.md$/i,
    path: /(?:^|\/)(?:readme[._-]?(?:es(?:[._-]?(?:es|mx|419))?|spanish|espanol|español)\.md|(?:es|es[-_]es)\/readme\.md)$/i,
  },
  fr: {
    filename: /^readme[._-]?(?:fr(?:[._-]?(?:fr|ca))?|french|francais|français)\.md$/i,
    path: /(?:^|\/)(?:readme[._-]?(?:fr(?:[._-]?(?:fr|ca))?|french|francais|français)\.md|(?:fr|fr[-_]fr)\/readme\.md)$/i,
  },
  ja: {
    filename: /^readme[._-]?(?:ja(?:[._-]?jp)?|jp|japanese|日本語)\.md$/i,
    path: /(?:^|\/)(?:readme[._-]?(?:ja(?:[._-]?jp)?|jp|japanese|日本語)\.md|(?:ja|jp|ja[-_]jp)\/readme\.md)$/i,
  },
  ko: {
    filename: /^readme[._-]?(?:ko(?:[._-]?kr)?|kr|korean|한국어)\.md$/i,
    path: /(?:^|\/)(?:readme[._-]?(?:ko(?:[._-]?kr)?|kr|korean|한국어)\.md|(?:ko|kr|ko[-_]kr)\/readme\.md)$/i,
  },
  pt: {
    filename: /^readme[._-]?(?:pt(?:[._-]?(?:br|pt))?|portuguese|portugues|português)\.md$/i,
    path: /(?:^|\/)(?:readme[._-]?(?:pt(?:[._-]?(?:br|pt))?|portuguese|portugues|português)\.md|(?:pt|pt[-_]br|pt[-_]pt)\/readme\.md)$/i,
  },
  ru: {
    filename: /^readme[._-]?(?:ru(?:[._-]?ru)?|russian|русский)\.md$/i,
    path: /(?:^|\/)(?:readme[._-]?(?:ru(?:[._-]?ru)?|russian|русский)\.md|(?:ru|ru[-_]ru)\/readme\.md)$/i,
  },
  zh: {
    filename: /^readme[._-]?(?:zh(?:[._-]?(?:cn|hans|sg|tw|hk|hant))?|cn|chs|sc|chinese|中文)\.md$/i,
    path: /(?:^|\/)(?:readme[._-]?(?:zh(?:[._-]?(?:cn|hans|sg|tw|hk|hant))?|cn|chs|sc|chinese|中文)\.md|(?:zh|zh[-_]cn|zh[-_]hans|cn)\/readme\.md)$/i,
  },
};

const ZDOC_HOST_RE = /^https?:\/\/(?:www\.)?(?:zdoc\.app|readme-i18n\.com)\//i;

const GITHUB_REPO_URL_RE =
  /^https?:\/\/(?:www\.)?(?:github\.com|raw\.githubusercontent\.com)\/([^/]+)\/([^/]+)\/(.+)$/i;

/**
 * Detects native translated README files/links maintained directly by the upstream repository
 * across all 9 supported languages (excluding zdoc.app links and unrelated GitHub repos).
 */
export function detectNativeLangReadmes(readmeText, rootFileNames = [], repoSlugs = []) {
  const matchesByLang = {};
  const allowedSlugs = new Set(
    (Array.isArray(repoSlugs) ? repoSlugs : [repoSlugs])
      .filter((s) => typeof s === "string" && s.includes("/"))
      .map((s) => s.trim().toLowerCase())
  );

  const addMatch = (lang, value) => {
    if (!matchesByLang[lang]) matchesByLang[lang] = new Set();
    matchesByLang[lang].add(value);
  };

  for (const name of rootFileNames || []) {
    if (typeof name !== "string") continue;
    const trimmed = name.trim();
    for (const [lang, patterns] of Object.entries(NATIVE_LANG_PATTERNS)) {
      if (patterns.filename.test(trimmed)) {
        addMatch(lang, `file:${trimmed}`);
      }
    }
  }

  const text = String(readmeText || "");
  const hrefCandidates = [];
  for (const m of text.matchAll(/\]\(([^)\s]+)(?:\s+["'][^"']*["'])?\)/g)) {
    hrefCandidates.push(m[1]);
  }
  for (const m of text.matchAll(/\bhref\s*=\s*["']([^"']+)["']/gi)) {
    hrefCandidates.push(m[1]);
  }

  for (const rawHref of hrefCandidates) {
    const href = String(rawHref || "").trim();
    if (!href || ZDOC_HOST_RE.test(href)) continue;
    const clean = href.split(/[?#]/)[0].replace(/^\.\/+/, "");
    if (!clean) continue;

    let pathToCheck = clean;
    if (/^https?:\/\//i.test(clean)) {
      const ghMatch = clean.match(GITHUB_REPO_URL_RE);
      if (!ghMatch) continue;
      const targetSlug = `${ghMatch[1]}/${ghMatch[2]}`.toLowerCase();
      if (allowedSlugs.size > 0 && !allowedSlugs.has(targetSlug)) {
        continue;
      }
      pathToCheck = ghMatch[3];
    }

    for (const [lang, patterns] of Object.entries(NATIVE_LANG_PATTERNS)) {
      if (patterns.path.test(pathToCheck)) {
        addMatch(lang, `link:${clean}`);
      }
    }
  }

  const normalized = {};
  const langs = Object.keys(matchesByLang).sort();
  for (const lang of langs) {
    normalized[lang] = [...matchesByLang[lang]].sort();
  }

  return {
    langs,
    matchesByLang: normalized,
  };
}

/**
 * Detects whether a repository already maintains its own native Chinese README
 * (either as a root-level file or linked from the main README, excluding zdoc.app links
 * and links pointing to unrelated GitHub repositories when `repoSlugs` is provided).
 */
export function hasNativeChineseReadme(readmeText, rootFileNames = [], repoSlugs = []) {
  const res = detectNativeLangReadmes(readmeText, rootFileNames, repoSlugs);
  const zhMatches = res.matchesByLang.zh || [];
  return {
    detected: zhMatches.length > 0,
    matches: zhMatches,
  };
}
