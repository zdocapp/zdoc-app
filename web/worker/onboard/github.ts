import {
  GITHUB_WORKFLOW_FILE,
  GITHUB_WORKFLOW_OWNER,
  GITHUB_WORKFLOW_REPO,
  MAX_README_BYTES,
  MIN_README_BYTES,
  buildIssueHtmlUrl,
  decodeBase64Utf8,
  detectReadmeLang,
  escapeRegex,
  githubHeaders,
  readmeContainsRepoZdocLink,
  type GithubInspection,
} from "./utils";

export async function inspectGithubRepo(
  owner: string,
  repo: string,
  token: string,
  minAutoStars: number,
): Promise<GithubInspection> {
  const headers = githubHeaders(token);
  const fallbackSlug = `${owner}/${repo}`;

  try {
    const repoRes = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,
      { headers },
    );
    if (repoRes.status === 404) {
      return {
        status: "not_found",
        canonicalOwner: owner,
        canonicalRepo: repo,
        canonicalSlug: fallbackSlug,
        stars: 0,
        isFork: false,
        parentSlug: "",
        readmeBytes: 0,
        detectedLang: "en",
        reason: "Repository not found",
      };
    }
    if (!repoRes.ok) {
      return {
        status: "api_error",
        canonicalOwner: owner,
        canonicalRepo: repo,
        canonicalSlug: fallbackSlug,
        stars: 0,
        isFork: false,
        parentSlug: "",
        readmeBytes: 0,
        detectedLang: "en",
        reason: `GitHub API returned ${repoRes.status}`,
      };
    }

    const repoData = (await repoRes.json()) as {
      owner?: { login?: string };
      name?: string;
      private?: boolean;
      fork?: boolean;
      parent?: { full_name?: string };
      archived?: boolean;
      disabled?: boolean;
      stargazers_count?: number;
    };

    const canonicalOwner = repoData.owner?.login || owner;
    const canonicalRepo = repoData.name || repo;
    const canonicalSlug = `${canonicalOwner}/${canonicalRepo}`;
    const stars = Number(repoData.stargazers_count) || 0;
    const isFork = Boolean(repoData.fork);
    const parentSlug = typeof repoData.parent?.full_name === "string" ? repoData.parent.full_name : "";

    if (repoData.private || repoData.archived || repoData.disabled) {
      return {
        status: "ineligible",
        canonicalOwner,
        canonicalRepo,
        canonicalSlug,
        stars,
        isFork,
        parentSlug,
        readmeBytes: 0,
        detectedLang: "en",
        reason: "Repository is private, archived, or disabled",
      };
    }

    const readmeRes = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(canonicalOwner)}/${encodeURIComponent(canonicalRepo)}/readme`,
      { headers },
    );
    if (!readmeRes.ok) {
      return {
        status: "not_linked",
        canonicalOwner,
        canonicalRepo,
        canonicalSlug,
        stars,
        isFork,
        parentSlug,
        readmeBytes: 0,
        detectedLang: "en",
        reason: "No readable README found",
      };
    }

    const readmeData = (await readmeRes.json()) as { content?: string; size?: number };
    const readmeText = decodeBase64Utf8(readmeData.content || "");
    const readmeBytes = new TextEncoder().encode(readmeText).byteLength;
    const detectedLang = detectReadmeLang(readmeText);

    const hasOwnLink =
      readmeContainsRepoZdocLink(readmeText, canonicalOwner, canonicalRepo) ||
      readmeContainsRepoZdocLink(readmeText, owner, repo);

    if (!hasOwnLink) {
      return {
        status: "not_linked",
        canonicalOwner,
        canonicalRepo,
        canonicalSlug,
        stars,
        isFork,
        parentSlug,
        readmeBytes,
        detectedLang,
        reason: "README does not contain a zdoc.app link pointing to this repository",
      };
    }

    if (readmeBytes < MIN_README_BYTES) {
      return {
        status: "ineligible",
        canonicalOwner,
        canonicalRepo,
        canonicalSlug,
        stars,
        isFork,
        parentSlug,
        readmeBytes,
        detectedLang,
        reason: `README is too short (${readmeBytes} bytes; minimum is ${MIN_README_BYTES} bytes)`,
      };
    }

    if (readmeBytes > MAX_README_BYTES) {
      return {
        status: "eligible_review",
        canonicalOwner,
        canonicalRepo,
        canonicalSlug,
        stars,
        isFork,
        parentSlug,
        readmeBytes,
        detectedLang,
        reason: `Large README (${(readmeBytes / 1024).toFixed(1)} KB > 80 KB)`,
      };
    }

    if (stars < minAutoStars) {
      return {
        status: "eligible_review",
        canonicalOwner,
        canonicalRepo,
        canonicalSlug,
        stars,
        isFork,
        parentSlug,
        readmeBytes,
        detectedLang,
        reason: `Under ${minAutoStars} stars (${stars}★)`,
      };
    }

    return {
      status: "eligible_auto",
      canonicalOwner,
      canonicalRepo,
      canonicalSlug,
      stars,
      isFork,
      parentSlug,
      readmeBytes,
      detectedLang,
      reason: "",
    };
  } catch (err) {
    return {
      status: "api_error",
      canonicalOwner: owner,
      canonicalRepo: repo,
      canonicalSlug: fallbackSlug,
      stars: 0,
      isFork: false,
      parentSlug: "",
      readmeBytes: 0,
      detectedLang: "en",
      reason: err instanceof Error ? err.message : "Network error",
    };
  }
}

export async function dispatchOnboardWorkflow(token: string): Promise<boolean> {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${GITHUB_WORKFLOW_OWNER}/${GITHUB_WORKFLOW_REPO}/actions/workflows/${GITHUB_WORKFLOW_FILE}/dispatches`,
      {
        method: "POST",
        headers: githubHeaders(token, { "Content-Type": "application/json" }),
        body: JSON.stringify({ ref: "main" }),
      },
    );
    return res.status === 204 || res.ok;
  } catch {
    return false;
  }
}

export async function findExistingOpenReviewIssue(
  canonicalSlug: string,
  token: string,
): Promise<{ number: number; htmlUrl: string; createdAtSec: number | null } | null> {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${GITHUB_WORKFLOW_OWNER}/${GITHUB_WORKFLOW_REPO}/issues?state=open&labels=repo-request&per_page=100`,
      { headers: githubHeaders(token) },
    );
    if (!res.ok) return null;
    const issues = (await res.json()) as Array<{
      number?: number;
      html_url?: string;
      title?: string;
      body?: string;
      created_at?: string;
      pull_request?: unknown;
    }>;

    const escSlug = escapeRegex(canonicalSlug);
    const exactSlugRe = new RegExp(`(?:^|[\\s\`\\[])${escSlug}(?:$|[\\s\`\\]/?#)"'>])`, "i");
    const exactUrlRe = new RegExp(`github\\.com\\/${escSlug}(?:[/?#)\\]"'\\s>]|$)`, "i");

    for (const issue of issues) {
      if (issue.pull_request || !issue.number) continue;
      const title = issue.title || "";
      const body = issue.body || "";
      if (exactSlugRe.test(title) || exactUrlRe.test(body)) {
        const parsedTs = issue.created_at ? Math.floor(Date.parse(issue.created_at) / 1000) : NaN;
        return {
          number: issue.number,
          htmlUrl: issue.html_url || buildIssueHtmlUrl(issue.number),
          createdAtSec: Number.isFinite(parsedTs) && parsedTs > 0 ? parsedTs : null,
        };
      }
    }
  } catch {
    // Non-fatal; proceed to creation
  }
  return null;
}

export async function createAutoReviewIssue(
  inspection: GithubInspection,
  token: string,
): Promise<{ number: number; htmlUrl: string } | null> {
  const sizeKb = (inspection.readmeBytes / 1024).toFixed(1);
  const forkNote = inspection.isFork
    ? `Yes (parent: \`${inspection.parentSlug || "unknown"}\`)`
    : "No";

  // Keep the target repo URL as the very first URL in the body so onboard-repos.yml always extracts it accurately.
  const body = [
    `https://github.com/${inspection.canonicalSlug}`,
    "",
    "Auto-submitted via zdoc.app after verifying that the official README embeds a `zdoc.app` link.",
    "",
    "| Field | Value |",
    "| :--- | :--- |",
    `| Repository | \`${inspection.canonicalSlug}\` |`,
    `| Stars | ${inspection.stars} |`,
    `| Fork | ${forkNote} |`,
    `| README Size | ${sizeKb} KB |`,
    `| Detected Source Language | \`${inspection.detectedLang}\` |`,
    "",
    "---",
    "_Maintainer action: add the `approved` label to queue this repository for the next local translation & publish run._",
  ].join("\n");

  try {
    const res = await fetch(
      `https://api.github.com/repos/${GITHUB_WORKFLOW_OWNER}/${GITHUB_WORKFLOW_REPO}/issues`,
      {
        method: "POST",
        headers: githubHeaders(token, { "Content-Type": "application/json" }),
        body: JSON.stringify({
          title: `[Add Repo] ${inspection.canonicalSlug}`,
          body,
          labels: ["repo-request"],
        }),
      },
    );
    if (!res.ok) {
      console.warn(`[onboard] Failed to create GitHub issue (${res.status}) for ${inspection.canonicalSlug}`);
      return null;
    }
    const created = (await res.json()) as { number?: number; html_url?: string };
    if (!created.number) return null;
    return {
      number: created.number,
      htmlUrl: created.html_url || buildIssueHtmlUrl(created.number),
    };
  } catch (err) {
    console.warn("[onboard] Exception creating GitHub issue:", err);
    return null;
  }
}
