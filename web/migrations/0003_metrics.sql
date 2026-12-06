-- Expand existing UV tables to track desktop (>= 1024px sidebar-eligible) traffic
ALTER TABLE uv_dedup ADD COLUMN is_desktop INTEGER NOT NULL DEFAULT 0;
ALTER TABLE daily_stats ADD COLUMN desktop_uv INTEGER NOT NULL DEFAULT 0;
ALTER TABLE daily_stats ADD COLUMN desktop_pv INTEGER NOT NULL DEFAULT 0;

-- Ephemeral per-day deduplication for event & ad unique counts (auto-pruned after 2 days)
CREATE TABLE IF NOT EXISTS event_dedup (
  date TEXT NOT NULL,
  dedup_key TEXT NOT NULL,
  visitor_hash TEXT NOT NULL,
  PRIMARY KEY (date, dedup_key, visitor_hash)
);

CREATE INDEX IF NOT EXISTS idx_event_dedup_date
  ON event_dedup (date);

-- Permanent per-day ad & sponsor-CTA inventory and engagement stats
-- kind: 'sponsor' | 'cta_empty' | 'cta_header'
CREATE TABLE IF NOT EXISTS daily_ad_stats (
  date TEXT NOT NULL,
  slot TEXT NOT NULL,
  item_id TEXT NOT NULL,
  kind TEXT NOT NULL,
  repo_slug TEXT NOT NULL,
  locale TEXT NOT NULL,
  eligible_views INTEGER NOT NULL DEFAULT 0,
  impressions INTEGER NOT NULL DEFAULT 0,
  unique_impressions INTEGER NOT NULL DEFAULT 0,
  clicks INTEGER NOT NULL DEFAULT 0,
  unique_clicks INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (date, slot, item_id, kind, repo_slug, locale)
);

CREATE INDEX IF NOT EXISTS idx_daily_ad_stats_item_date
  ON daily_ad_stats (item_id, date);

CREATE INDEX IF NOT EXISTS idx_daily_ad_stats_kind_date
  ON daily_ad_stats (kind, date);

-- Permanent per-day funnel & growth signal stats
-- event_name: 'advertise_view' | 'advertise_copy_email' | 'advertise_mailto_click'
--           | 'missing_lang' | 'add_repo_submit' | 'add_repo_accepted' | 'ai_cta_click'
CREATE TABLE IF NOT EXISTS daily_funnel_stats (
  date TEXT NOT NULL,
  event_name TEXT NOT NULL,
  locale TEXT NOT NULL,
  target_key TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  unique_count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (date, event_name, locale, target_key)
);

CREATE INDEX IF NOT EXISTS idx_daily_funnel_stats_event_date
  ON daily_funnel_stats (event_name, date);

-- Permanent per-day external acquisition & UTM campaign stats (external referrers / UTMs only)
CREATE TABLE IF NOT EXISTS daily_acquisition_stats (
  date TEXT NOT NULL,
  source TEXT NOT NULL,
  medium TEXT NOT NULL,
  campaign TEXT NOT NULL,
  entry_type TEXT NOT NULL,
  locale TEXT NOT NULL,
  sessions INTEGER NOT NULL DEFAULT 0,
  views INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (date, source, medium, campaign, entry_type, locale)
);

CREATE INDEX IF NOT EXISTS idx_daily_acquisition_stats_source_date
  ON daily_acquisition_stats (source, date);
