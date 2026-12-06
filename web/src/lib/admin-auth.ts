const TOKEN_KEY = "zdoc_metrics_token";

export function getAdminToken(): string {
  try {
    return sessionStorage.getItem(TOKEN_KEY) || "";
  } catch {
    return "";
  }
}

export function setAdminToken(val: string): void {
  try {
    if (val) sessionStorage.setItem(TOKEN_KEY, val);
    else sessionStorage.removeItem(TOKEN_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function fmtNum(n: number): string {
  return new Intl.NumberFormat().format(n);
}

export function fmtPct(ratio: number | null, digits = 2): string {
  return ratio === null ? "—" : `${(ratio * 100).toFixed(digits)}%`;
}

export function fmtSignedPct(ratio: number | null, digits = 1): string {
  if (ratio === null) return "—";
  const pct = (ratio * 100).toFixed(digits);
  return ratio > 0 ? `+${pct}%` : `${pct}%`;
}

export function fmtLocalTime(iso: string): string {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleString(undefined, {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
  } catch {
    return iso;
  }
}

export function escHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function downloadFile(filename: string, content: string, mime: string): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function csvCell(val: unknown): string {
  const str = val === null || val === undefined ? "" : String(val);
  return /[",\n\r]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
}

export function setText(selector: string, text: string): void {
  const el = document.querySelector<HTMLElement>(selector);
  if (el) el.textContent = text;
}

export interface AdminShellController {
  showAuth: (message?: string) => void;
  showDashboard: () => void;
  fetchJson: <T>(url: string) => Promise<T | null>;
}

export function initAdminShell(options: {
  pageTitle: string;
  onReady: (shell: AdminShellController) => void | Promise<void>;
  onLogout?: () => void;
}): AdminShellController {
  const authPanel = document.querySelector<HTMLElement>("[data-auth-panel]");
  const authForm = document.querySelector<HTMLFormElement>("[data-auth-form]");
  const authError = document.querySelector<HTMLElement>("[data-auth-error]");
  const tokenInput = document.querySelector<HTMLInputElement>("#admin-token-input");
  const dashboardHeader = document.querySelector<HTMLElement>("[data-dashboard-header]");
  const dashboard = document.querySelector<HTMLElement>("[data-dashboard]");
  const logoutBtn = document.querySelector<HTMLButtonElement>("[data-logout-btn]");
  const themeToggle = document.querySelector<HTMLButtonElement>("[data-theme-toggle]");

  themeToggle?.addEventListener("click", () => {
    const nextDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("theme", nextDark ? "dark" : "light");
    } catch {}
  });

  const showAuth = (message = "") => {
    document.title = "Sign in | zdoc.app";
    authPanel?.classList.remove("hidden");
    dashboardHeader?.classList.add("hidden");
    dashboard?.classList.add("hidden");
    logoutBtn?.classList.add("hidden");
    if (authError) {
      if (message) {
        authError.textContent = message;
        authError.classList.remove("hidden");
      } else {
        authError.classList.add("hidden");
      }
    }
  };

  const showDashboard = () => {
    document.title = options.pageTitle;
    authPanel?.classList.add("hidden");
    dashboardHeader?.classList.remove("hidden");
    dashboard?.classList.remove("hidden");
    logoutBtn?.classList.remove("hidden");
  };

  const fetchJson = async <T,>(url: string): Promise<T | null> => {
    const token = getAdminToken();
    if (!token) {
      showAuth();
      return null;
    }
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.status === 401) {
      setAdminToken("");
      showAuth("Token 无效");
      return null;
    }
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`HTTP ${res.status}: ${text}`);
    }
    return (await res.json()) as T;
  };

  const controller: AdminShellController = { showAuth, showDashboard, fetchJson };

  authForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = (tokenInput?.value || "").trim();
    if (!val) return;
    setAdminToken(val);
    if (tokenInput) tokenInput.value = "";
    void options.onReady(controller);
  });

  logoutBtn?.addEventListener("click", () => {
    setAdminToken("");
    options.onLogout?.();
    showAuth();
  });

  if (getAdminToken()) {
    // Hide auth panel immediately during token verification to avoid flash when navigating tabs
    authPanel?.classList.add("hidden");
    queueMicrotask(() => {
      void options.onReady(controller);
    });
  } else {
    showAuth();
  }

  return controller;
}
