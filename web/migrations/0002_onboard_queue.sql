-- Auto-onboarding queue & negative-cache table for verified GitHub repos embedding zdoc.app links
CREATE TABLE IF NOT EXISTS onboard_queue (
  slug TEXT PRIMARY KEY,
  canonical_slug TEXT NOT NULL,
  status TEXT NOT NULL,
  stars INTEGER NOT NULL DEFAULT 0,
  reason TEXT NOT NULL DEFAULT '',
  attempts INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_onboard_queue_status_updated
  ON onboard_queue (status, updated_at);

-- Atomic global daily auto-onboard quota counter (default cap: 25 repos/day)
CREATE TABLE IF NOT EXISTS onboard_daily_quota (
  date TEXT PRIMARY KEY,
  count INTEGER NOT NULL DEFAULT 0
);
