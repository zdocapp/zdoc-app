import { escapeHtml, htmlResponse } from "./utils";

export function renderWaitingPage(locale: string, canonicalSlug: string): Response {
  const isZh = locale === "zh";
  const safeSlug = escapeHtml(canonicalSlug);
  const safeLocale = escapeHtml(locale);
  const title = isZh ? `正在生成 ${safeSlug} 多语言译文 | zdoc.app` : `Generating translations for ${safeSlug} | zdoc.app`;
  const heading = isZh ? "已检测到 README 链接，正在自动收录" : "zdoc Link Detected — Generating Translations";
  const body = isZh
    ? `我们已确认 <strong>${safeSlug}</strong> 的官方 README 嵌入了 zdoc.app 链接，系统正在后台生成 9 语种译文并部署上线（通常需要 2–4 分钟）。本页面将自动检测并在上线后刷新。`
    : `We verified the zdoc.app link in <strong>${safeSlug}</strong>'s official README. Our pipeline is generating 9-language translations and deploying now (typically 2–4 minutes). This page will refresh automatically once live.`;
  const ghLabel = isZh ? "先去 GitHub 查看原文" : "Read Original on GitHub";
  const statusLabel = isZh ? "后台自动构建中，每 15 秒检测一次上线状态..." : "Building in the background, checking status every 15s...";

  const html = `<!doctype html>
<html lang="${safeLocale}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <meta name="robots" content="noindex,nofollow" />
  <title>${title}</title>
  <style>
    :root { color-scheme: light dark; }
    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #fff; color: #111827; display: flex; min-height: 100vh; align-items: center; justify-content: center; padding: 24px; }
    @media (prefers-color-scheme: dark) { body { background: #0d1117; color: #e6edf3; } .card { border-color: #30363d; background: #161b22; } .muted { color: #8b949e; } .btn-sec { border-color: #30363d; color: #e6edf3; } }
    .card { max-width: 540px; width: 100%; border: 1px solid #e5e7eb; border-radius: 14px; padding: 32px; text-align: center; box-shadow: 0 4px 20px rgba(0,0,0,0.04); }
    .spinner { width: 32px; height: 32px; border: 3px solid rgba(37,99,235,0.2); border-top-color: #2563eb; border-radius: 50%; animation: spin 0.9s linear infinite; margin: 0 auto 20px; }
    @keyframes spin { to { transform: rotate(360deg); } }
    h1 { font-size: 22px; margin: 0 0 12px; font-weight: 600; }
    p { font-size: 15px; line-height: 1.65; margin: 0 0 20px; }
    .muted { color: #6b7280; font-size: 13px; }
    .actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; margin-top: 20px; }
    a { text-decoration: none; font-size: 14px; font-weight: 500; padding: 10px 18px; border-radius: 8px; }
    .btn-pri { background: #2563eb; color: #fff; }
    .btn-sec { border: 1px solid #d1d5db; color: #111827; }
  </style>
</head>
<body>
  <main class="card">
    <div class="spinner" id="spinner" aria-hidden="true"></div>
    <h1 id="heading">${heading}</h1>
    <p id="body-text">${body}</p>
    <p class="muted" id="status-text">${statusLabel}</p>
    <div class="actions" id="actions">
      <a class="btn-sec" href="https://github.com/${safeSlug}" target="_blank" rel="noopener noreferrer">${ghLabel}</a>
      <a class="btn-sec" href="/${safeLocale}">zdoc.app</a>
    </div>
  </main>
  <script>
    (function () {
      var slug = ${JSON.stringify(canonicalSlug)};
      var locale = ${JSON.stringify(locale)};
      var isZh = ${JSON.stringify(isZh)};
      var attempts = 0;
      var timer = null;
      function stop() {
        if (timer) { clearInterval(timer); timer = null; }
        var sp = document.getElementById("spinner");
        if (sp) sp.style.display = "none";
      }
      function poll() {
        attempts++;
        if (attempts > 100) {
          stop();
          var st = document.getElementById("status-text");
          if (st) st.textContent = isZh ? "后台仍在处理中，请稍后刷新页面查看。" : "Still processing in the background. Please refresh later.";
          return;
        }
        fetch("/api/onboard-status?repo=" + encodeURIComponent(slug), { cache: "no-store" })
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (d) {
            if (!d) return;
            if (d.status === "ready") {
              stop();
              window.location.replace("/" + locale + "/" + (d.canonical || slug));
            } else if (d.status === "issue_created") {
              stop();
              var h = document.getElementById("heading");
              var b = document.getElementById("body-text");
              var st = document.getElementById("status-text");
              var acts = document.getElementById("actions");
              if (h) h.textContent = isZh ? "已转入人工处理队列" : "Moved to Manual Review Queue";
              if (b) b.textContent = isZh
                ? "自动翻译遇到异常，系统已自动创建追踪记录（Issue #" + (d.issueNumber || "") + "），维护者处理完成后将自动上线。"
                : "Automatic translation hit an issue and was moved to maintainer review (Issue #" + (d.issueNumber || "") + "). It will go live once processed.";
              if (st) st.textContent = "";
              if (acts && d.issueUrl) {
                var a = document.createElement("a");
                a.className = "btn-pri";
                a.href = d.issueUrl;
                a.target = "_blank";
                a.rel = "noopener noreferrer";
                a.textContent = isZh ? ("查看处理进度 (Issue #" + (d.issueNumber || "") + ")") : ("Track Progress (Issue #" + (d.issueNumber || "") + ")");
                acts.insertBefore(a, acts.firstChild);
              }
            } else if (d.status === "failed" || d.status === "ineligible") {
              stop();
              var st2 = document.getElementById("status-text");
              if (st2) st2.textContent = (isZh ? "自动收录未能完成：" : "Automatic onboarding could not complete: ") + (d.reason || "");
            }
          })
          .catch(function () {});
      }
      timer = setInterval(poll, 15000);
    })();
  </script>
</body>
</html>`;
  return htmlResponse(html, 202);
}

export function renderReviewSubmittedPage(locale: string, canonicalSlug: string, issueNumber: number, issueUrl: string): Response {
  const isZh = locale === "zh";
  const safeSlug = escapeHtml(canonicalSlug);
  const safeLocale = escapeHtml(locale);
  const safeIssueUrl = escapeHtml(issueUrl);
  const title = isZh ? `已提交收录 ${safeSlug} | zdoc.app` : `Submitted ${safeSlug} | zdoc.app`;
  const heading = isZh ? "已检测到 README 链接，已自动进入收录队列" : "zdoc Link Verified — Queued for Publishing";
  const body = isZh
    ? `我们已确认 <strong>${safeSlug}</strong> 的官方 README 包含 zdoc.app 链接，并为你自动创建了收录追踪记录（<strong>Issue #${issueNumber}</strong>）。维护者确认后将完成 9 语种翻译并上线（通常 24 小时内），你无需进行任何其他操作。`
    : `We verified the zdoc.app link in <strong>${safeSlug}</strong>'s official README and automatically queued it for publishing (<strong>Issue #${issueNumber}</strong>). Once confirmed by a maintainer, 9-language translations will be published (typically within 24 hours) with no further action needed.`;
  const trackLabel = isZh ? `查看收录进度 (Issue #${issueNumber})` : `Track Progress (Issue #${issueNumber})`;
  const ghLabel = isZh ? "返回 GitHub 原仓库" : "View on GitHub";

  const html = `<!doctype html>
<html lang="${safeLocale}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <meta name="robots" content="noindex,nofollow" />
  <title>${title}</title>
  <style>
    :root { color-scheme: light dark; }
    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #fff; color: #111827; display: flex; min-height: 100vh; align-items: center; justify-content: center; padding: 24px; }
    @media (prefers-color-scheme: dark) { body { background: #0d1117; color: #e6edf3; } .card { border-color: #30363d; background: #161b22; } .btn-sec { border-color: #30363d; color: #e6edf3; } .badge { background: rgba(34,197,94,0.16); color: #4ade80; } }
    .card { max-width: 560px; width: 100%; border: 1px solid #e5e7eb; border-radius: 14px; padding: 32px; text-align: center; box-shadow: 0 4px 20px rgba(0,0,0,0.04); }
    .badge { width: 40px; height: 40px; border-radius: 9999px; background: #dcfce7; color: #15803d; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 16px; font-size: 20px; font-weight: 700; }
    h1 { font-size: 21px; margin: 0 0 12px; font-weight: 600; }
    p { font-size: 15px; line-height: 1.65; margin: 0 0 20px; }
    .actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; margin-top: 22px; }
    a { text-decoration: none; font-size: 14px; font-weight: 500; padding: 10px 18px; border-radius: 8px; }
    .btn-pri { background: #2563eb; color: #fff; }
    .btn-sec { border: 1px solid #d1d5db; color: #111827; }
  </style>
</head>
<body>
  <main class="card">
    <div class="badge" aria-hidden="true">✓</div>
    <h1>${heading}</h1>
    <p>${body}</p>
    <div class="actions">
      <a class="btn-pri" href="${safeIssueUrl}" target="_blank" rel="noopener noreferrer">${trackLabel}</a>
      <a class="btn-sec" href="https://github.com/${safeSlug}" target="_blank" rel="noopener noreferrer">${ghLabel}</a>
    </div>
  </main>
</body>
</html>`;
  return htmlResponse(html, 202);
}

export function renderManualFallbackPage(locale: string, canonicalSlug: string, issueUrl: string, reason: string): Response {
  const isZh = locale === "zh";
  const safeSlug = escapeHtml(canonicalSlug);
  const safeLocale = escapeHtml(locale);
  const safeIssueUrl = escapeHtml(issueUrl);
  const title = isZh ? `申请收录 ${safeSlug} | zdoc.app` : `Submit ${safeSlug} to zdoc.app`;
  const heading = isZh ? "已检测到 README 链接，点击完成收录提交" : "zdoc Link Verified — Complete Submission";
  const body = isZh
    ? `我们已检测到 <strong>${safeSlug}</strong> 的官方 README 包含 zdoc.app 链接。请点击下方按钮打开已自动填好的 GitHub Issue 完成提交，确认后即自动翻译上线。`
    : `We verified the zdoc.app link in <strong>${safeSlug}</strong>'s official README. Click below to open a pre-filled GitHub Issue and complete your submission.`;
  const submitLabel = isZh ? "一键提交收录申请（GitHub Issue）" : "Submit Onboarding Request (GitHub Issue)";
  const ghLabel = isZh ? "返回 GitHub 原仓库" : "View on GitHub";

  const html = `<!doctype html>
<html lang="${safeLocale}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <meta name="robots" content="noindex,nofollow" />
  <title>${title}</title>
  <style>
    :root { color-scheme: light dark; }
    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #fff; color: #111827; display: flex; min-height: 100vh; align-items: center; justify-content: center; padding: 24px; }
    @media (prefers-color-scheme: dark) { body { background: #0d1117; color: #e6edf3; } .card { border-color: #30363d; background: #161b22; } .muted { color: #8b949e; } .btn-sec { border-color: #30363d; color: #e6edf3; } }
    .card { max-width: 560px; width: 100%; border: 1px solid #e5e7eb; border-radius: 14px; padding: 32px; text-align: center; }
    h1 { font-size: 21px; margin: 0 0 12px; font-weight: 600; }
    p { font-size: 15px; line-height: 1.65; margin: 0 0 16px; }
    .muted { color: #6b7280; font-size: 13px; }
    .actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; margin-top: 22px; }
    a { text-decoration: none; font-size: 14px; font-weight: 500; padding: 10px 18px; border-radius: 8px; }
    .btn-pri { background: #2563eb; color: #fff; }
    .btn-sec { border: 1px solid #d1d5db; color: #111827; }
  </style>
</head>
<body>
  <main class="card">
    <h1>${heading}</h1>
    <p>${body}</p>
    ${reason ? `<p class="muted">${escapeHtml(reason)}</p>` : ""}
    <div class="actions">
      <a class="btn-pri" href="${safeIssueUrl}" target="_blank" rel="noopener noreferrer">${submitLabel}</a>
      <a class="btn-sec" href="https://github.com/${safeSlug}" target="_blank" rel="noopener noreferrer">${ghLabel}</a>
    </div>
  </main>
</body>
</html>`;
  return htmlResponse(html, 202);
}
