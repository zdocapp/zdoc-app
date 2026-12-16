/**
 * GitHub API client & upstream repository inspector for local onboarding/triage.
 * Token resolution order: content/.env -> process.env.GITHUB_TOKEN -> `gh auth token`.
 * Write actions using the `gh auth token` fallback verify the actor matches GITHUB_OWNER (or ZDOC_GITHUB_ACTOR)
 * to avoid accidentally mutating issues under a personal local `gh` account.
 */

import { execSync } from "node:child_process";
import fs from "node:fs";
import { GITHUB_OWNER, GITHUB_REPO, LABEL_REQUEST } from "./issue-templates.mjs";
import {
  MIN_README_BYTES,
  README_EXCERPT_CHARS,
  extractEmbeddedLangsFromReadme,
  extractZdocUrlsFromReadme,
  guessSourceLang,
  readmeContainsRepoZdocLink,
  resolveTargetLangs,
} from "./readme-utils.mjs";
import { CONTENT_ENV_PATH } from "./registry.mjs";

export const EXPECTED_GH_WRITE_ACTOR = process.env.ZDOC_GITHUB_ACTOR?.trim() || GITHUB_OWNER;

export function readGithubTokenFromContentEnv() {
  if (!fs.existsSync(CONTENT_ENV_PATH)) return null;
  try {
    const content = fs.readFileSync(CONTENT_ENV_PATH, "utf8");
    for (const rawLine of content.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#")) continue;
      const eqIdx = line.indexOf("=");
      if (eqIdx === -1) continue;
      const key = line.slice(0, eqIdx).trim();
      if (key !== "GITHUB_TOKEN") continue;
      let val = line.slice(eqIdx + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (val) return val.trim();
    }
  } catch {
    // Ignore unreadable content/.env
  }
  return null;
}

function readGithubTokenFromGhCli() {
  try {
    const token = execSync("gh auth token", { stdio: ["ignore", "pipe", "ignore"] })
      .toString("utf8")
      .trim();
    return token || null;
  } catch {
    return null;
  }
}

export function resolveGithubToken({
  env = process.env,
  contentEnvToken = readGithubTokenFromContentEnv(),
  readGhToken = readGithubTokenFromGhCli,
} = {}) {
  if (contentEnvToken) {
    return { token: contentEnvToken, source: "content/.env" };
  }
  const envToken = env?.GITHUB_TOKEN?.trim();
  if (envToken) {
    return { token: envToken, source: "process.env.GITHUB_TOKEN" };
  }
  const ghToken = readGhToken();
  if (ghToken) {
    return { token: ghToken, source: "gh auth token" };
  }
  return { token: null, source: null };
}

const resolvedToken = resolveGithubToken();
export const GITHUB_TOKEN = resolvedToken.token;
export const GITHUB_TOKEN_SOURCE = resolvedToken.source;

export async function ghRequest(apiPath, { method = "GET", body = null, allow404 = false } = {}) {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "zdoc-local-onboard/1.0",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (GITHUB_TOKEN) headers.Authorization = `Bearer ${GITHUB_TOKEN}`;
  if (body !== null) headers["Content-Type"] = "application/json";

  const res = await fetch(`https://api.github.com${apiPath}`, {
    method,
    headers,
    body: body !== null ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(20000),
  });
  if (allow404 && res.status === 404) return null;
  if (!res.ok) {
    const text = await res.text();
    const err = new Error(`GitHub API ${method} ${apiPath} failed (${res.status}): ${text.slice(0, 200)}`);
    err.status = res.status;
    throw err;
  }
  if (res.status === 204) return null;
  return res.json();
}

export async function listOpenIssuesByLabel(label) {
  const issues = [];
  for (let page = 1; page <= 10; page++) {
    const batch = await ghRequest(
      `/repos/${encodeURIComponent(GITHUB_OWNER)}/${encodeURIComponent(GITHUB_REPO)}/issues?state=open&labels=${encodeURIComponent(label)}&sort=created&direction=asc&per_page=100&page=${page}`
    );
    if (!Array.isArray(batch) || batch.length === 0) break;
    for (const iss of batch) {
      if (!iss.pull_request) issues.push(iss);
    }
    if (batch.length < 100) break;
  }
  return issues;
}

export function getIssueLabelNames(issue) {
  return (issue?.labels || [])
    .map((l) => (typeof l === "string" ? l : l?.name))
    .filter(Boolean);
}

export function hasLabel(issue, labelName) {
  const target = labelName.toLowerCase();
  return getIssueLabelNames(issue).some((n) => n.toLowerCase() === target);
}

export async function addIssueLabels(issueNumber, labels) {
  const list = [...new Set((labels || []).filter(Boolean))];
  if (list.length === 0) return;
  await ghRequest(
    `/repos/${encodeURIComponent(GITHUB_OWNER)}/${encodeURIComponent(GITHUB_REPO)}/issues/${issueNumber}/labels`,
    { method: "POST", body: { labels: list } }
  );
}

export async function removeIssueLabelSafe(issueNumber, labelName) {
  await ghRequest(
    `/repos/${encodeURIComponent(GITHUB_OWNER)}/${encodeURIComponent(GITHUB_REPO)}/issues/${issueNumber}/labels/${encodeURIComponent(labelName)}`,
    { method: "DELETE", allow404: true }
  ).catch(() => {});
}

export async function createIssueComment(issueNumber, body) {
  await ghRequest(
    `/repos/${encodeURIComponent(GITHUB_OWNER)}/${encodeURIComponent(GITHUB_REPO)}/issues/${issueNumber}/comments`,
    { method: "POST", body: { body } }
  );
}

export async function closeIssueAsCompleted(issueNumber) {
  await ghRequest(
    `/repos/${encodeURIComponent(GITHUB_OWNER)}/${encodeURIComponent(GITHUB_REPO)}/issues/${issueNumber}`,
    { method: "PATCH", body: { state: "closed", state_reason: "completed" } }
  );
}

export async function ensureWriteAuthOrExit(actionName) {
  if (!GITHUB_TOKEN) {
    console.error(
      `[local-onboard] Missing GitHub token for ${actionName}. Provide GITHUB_TOKEN in content/.env, set process.env.GITHUB_TOKEN, or sign in via \`gh auth login\`.`
    );
    process.exit(1);
  }
  if (GITHUB_TOKEN_SOURCE === "gh auth token") {
    const actor = await ghRequest("/user").catch(() => null);
    const login = typeof actor?.login === "string" ? actor.login.trim() : "";
    if (!login || login.toLowerCase() !== EXPECTED_GH_WRITE_ACTOR.toLowerCase()) {
      console.error(
        `[local-onboard] Refusing ${actionName}: \`gh auth token\` is authenticated as @${login || "unknown"}, expected @${EXPECTED_GH_WRITE_ACTOR}. Set GITHUB_TOKEN in content/.env, switch gh account, or override ZDOC_GITHUB_ACTOR.`
      );
      process.exit(1);
    }
    return actor;
  }
  return null;
}

export async function fetchOpenRepoRequestIssueOrExit(issueNumber, actionName) {
  await ensureWriteAuthOrExit(actionName);
  if (!Number.isInteger(issueNumber) || issueNumber <= 0) {
    console.error(`[local-onboard] Invalid issue number for ${actionName}.`);
    process.exit(1);
  }
  const issue = await ghRequest(
    `/repos/${encodeURIComponent(GITHUB_OWNER)}/${encodeURIComponent(GITHUB_REPO)}/issues/${issueNumber}`,
    { allow404: true }
  );
  if (!issue) {
    console.error(`[local-onboard] Issue #${issueNumber} not found.`);
    process.exit(1);
  }
  if (issue.pull_request) {
    console.error(`[local-onboard] #${issueNumber} is a pull request, not an issue.`);
    process.exit(1);
  }
  if (issue.state !== "open") {
    console.error(`[local-onboard] Issue #${issueNumber} is already ${issue.state}.`);
    process.exit(1);
  }
  if (!hasLabel(issue, LABEL_REQUEST)) {
    console.error(
      `[local-onboard] Refusing ${actionName} on #${issueNumber}: issue does not carry required "${LABEL_REQUEST}" label.`
    );
    process.exit(1);
  }
  return issue;
}

export async function inspectUpstreamRepo(slug, { includeDetails = false } = {}) {
  const [reqOwner, reqRepo] = slug.split("/");
  const info = await ghRequest(`/repos/${encodeURIComponent(reqOwner)}/${encodeURIComponent(reqRepo)}`, {
    allow404: true,
  });
  if (!info) return { ok: false, reasonCode: "not_found", reason: "Repository not found (404)" };

  const canonicalOwner = info.owner?.login || reqOwner;
  const canonicalRepo = info.name || reqRepo;
  const canonicalSlug = `${canonicalOwner}/${canonicalRepo}`;
  const stars = Number(info.stargazers_count) || 0;
  const isFork = Boolean(info.fork);
  const parentSlug = typeof info.parent?.full_name === "string" ? info.parent.full_name : "";

  if (info.private || info.archived || info.disabled) {
    const repoStatus = info.private ? "private" : info.archived ? "archived" : "disabled";
    const statusReasons = {
      private: "Repository is private",
      archived: "Repository is archived",
      disabled: "Repository is disabled",
    };
    return {
      ok: false,
      reasonCode: "repo_unavailable",
      repoStatus,
      canonicalSlug,
      stars,
      isFork,
      parentSlug,
      reason: statusReasons[repoStatus],
    };
  }

  const readmeInfo = await ghRequest(
    `/repos/${encodeURIComponent(canonicalOwner)}/${encodeURIComponent(canonicalRepo)}/readme`,
    { allow404: true }
  );
  if (!readmeInfo?.content) {
    return {
      ok: false,
      reasonCode: "no_readme",
      canonicalSlug,
      stars,
      isFork,
      parentSlug,
      reason: "Repository has no README file",
    };
  }

  const readmeText = Buffer.from(readmeInfo.content, "base64").toString("utf8");
  const readmeBytes = Buffer.byteLength(readmeText, "utf8");
  if (readmeBytes < MIN_README_BYTES) {
    return {
      ok: false,
      reasonCode: "readme_too_short",
      canonicalSlug,
      stars,
      isFork,
      parentSlug,
      readmeBytes,
      reason: `README too short (${readmeBytes} B < ${MIN_README_BYTES} B)`,
    };
  }

  const hasZdocLink =
    readmeContainsRepoZdocLink(readmeText, canonicalOwner, canonicalRepo) ||
    readmeContainsRepoZdocLink(readmeText, reqOwner, reqRepo);
  const foundZdocUrls = hasZdocLink ? [] : extractZdocUrlsFromReadme(readmeText, 3);

  const detectedSourceLang = guessSourceLang(readmeText);
  const embeddedLangs = extractEmbeddedLangsFromReadme(readmeText, [canonicalSlug, slug]);
  const targetLangs = resolveTargetLangs(embeddedLangs, detectedSourceLang);

  const result = {
    ok: true,
    canonicalOwner,
    canonicalRepo,
    canonicalSlug,
    stars,
    isFork,
    parentSlug,
    readmeBytes,
    hasZdocLink,
    foundZdocUrls,
    detectedSourceLang,
    embeddedLangs,
    targetLangs,
  };

  if (includeDetails) {
    result.description = typeof info.description === "string" ? info.description.trim() : "";
    result.topics = Array.isArray(info.topics) ? info.topics : [];
    result.language = typeof info.language === "string" ? info.language : "";
    result.license = typeof info.license?.spdx_id === "string" ? info.license.spdx_id : "";
    result.homepage = typeof info.homepage === "string" ? info.homepage.trim() : "";
    result.createdAt = typeof info.created_at === "string" ? info.created_at : "";
    result.pushedAt = typeof info.pushed_at === "string" ? info.pushed_at : "";
    result.readmeExcerpt = readmeText.slice(0, README_EXCERPT_CHARS);
  }

  return result;
}
