-- Ephemeral per-day deduplication & 5-minute active-reader window (auto-pruned after 2 days)
CREATE TABLE IF NOT EXISTS uv_dedup (
  date TEXT NOT NULL,
  repo_slug TEXT NOT NULL,
  locale TEXT NOT NULL,
  visitor_hash TEXT NOT NULL,
  last_seen INTEGER NOT NULL,
  PRIMARY KEY (date, repo_slug, locale, visitor_hash)
);

CREATE INDEX IF NOT EXISTS idx_uv_dedup_repo_last_seen
  ON uv_dedup (repo_slug, last_seen);

CREATE INDEX IF NOT EXISTS idx_uv_dedup_date
  ON uv_dedup (date);

-- Permanent per-day x repo x locale aggregated stats (retained indefinitely)
CREATE TABLE IF NOT EXISTS daily_stats (
  date TEXT NOT NULL,
  repo_slug TEXT NOT NULL,
  locale TEXT NOT NULL,
  uv INTEGER NOT NULL DEFAULT 0,
  pv INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (date, repo_slug, locale)
);

CREATE INDEX IF NOT EXISTS idx_daily_stats_repo_date
  ON daily_stats (repo_slug, date);
