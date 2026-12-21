import {
  GITHUB_WORKFLOW_OWNER,
  GITHUB_WORKFLOW_REPO,
  githubHeaders,
  type OnboardEnv,
} from "./onboard/utils";

const GITHUB_DAILY_SYNC_WORKFLOW_FILE = "daily-sync.yml";
const DISPATCH_RETRY_DELAYS_MS = [2_000, 5_000];

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isRetryableStatus(status: number): boolean {
  return status === 429 || status >= 500;
}

/**
 * Trigger `.github/workflows/daily-sync.yml` via GitHub REST API `workflow_dispatch`.
 * Runs once daily at 00:00 UTC (08:00 BJT) via Cloudflare Workers Cron Triggers
 * to avoid multi-hour delays in GitHub Actions' native `schedule` queue.
 */
export async function handleDailySyncCron(
  controller: ScheduledController,
  env: OnboardEnv,
): Promise<void> {
  const token = env.GITHUB_DISPATCH_TOKEN?.trim();
  if (!token) {
    console.error("[cron] Missing GITHUB_DISPATCH_TOKEN; cannot dispatch daily-sync.yml");
    throw new Error("Missing GITHUB_DISPATCH_TOKEN");
  }

  const endpoint = `https://api.github.com/repos/${GITHUB_WORKFLOW_OWNER}/${GITHUB_WORKFLOW_REPO}/actions/workflows/${GITHUB_DAILY_SYNC_WORKFLOW_FILE}/dispatches`;
  const payload = JSON.stringify({
    ref: "main",
    inputs: {
      skip_if_trending_exists: "true",
    },
  });

  const maxAttempts = DISPATCH_RETRY_DELAYS_MS.length + 1;
  let lastError = "Unknown error";

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: githubHeaders(token, { "Content-Type": "application/json" }),
        body: payload,
      });

      if (res.status === 204 || res.ok) {
        console.log(
          `[cron] Dispatched ${GITHUB_DAILY_SYNC_WORKFLOW_FILE} (cron="${controller.cron}", scheduledTime=${new Date(controller.scheduledTime).toISOString()}, attempt=${attempt})`,
        );
        return;
      }

      const bodyText = (await res.text().catch(() => "")).slice(0, 300);
      lastError = `GitHub API returned ${res.status}${bodyText ? `: ${bodyText}` : ""}`;

      if (!isRetryableStatus(res.status) || attempt === maxAttempts) {
        console.error(`[cron] Failed to dispatch ${GITHUB_DAILY_SYNC_WORKFLOW_FILE}: ${lastError}`);
        throw new Error(lastError);
      }

      console.warn(
        `[cron] Retryable dispatch failure (attempt ${attempt}/${maxAttempts}): ${lastError}`,
      );
    } catch (err) {
      if (err instanceof Error && err.message === lastError) {
        throw err;
      }
      lastError = err instanceof Error ? err.message : String(err);
      if (attempt === maxAttempts) {
        console.error(`[cron] Exception dispatching ${GITHUB_DAILY_SYNC_WORKFLOW_FILE}: ${lastError}`);
        throw new Error(lastError);
      }
      console.warn(
        `[cron] Network error dispatching ${GITHUB_DAILY_SYNC_WORKFLOW_FILE} (attempt ${attempt}/${maxAttempts}): ${lastError}`,
      );
    }

    await sleep(DISPATCH_RETRY_DELAYS_MS[attempt - 1]);
  }
}
