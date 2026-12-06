CREATE TABLE IF NOT EXISTS subs (
  id TEXT PRIMARY KEY,          -- sha-256 of the push endpoint
  endpoint TEXT NOT NULL,
  p256dh TEXT NOT NULL,
  auth TEXT NOT NULL,
  tz TEXT NOT NULL DEFAULT 'Africa/Cairo',
  lang TEXT NOT NULL DEFAULT 'ar',
  created INTEGER NOT NULL,
  updated INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS rules (
  sub_id TEXT NOT NULL,
  kind TEXT NOT NULL,           -- 'workout' | 'weigh'
  hhmm TEXT NOT NULL,
  dow INTEGER,                  -- 0-6 for weekly rules, NULL for daily
  next_at INTEGER NOT NULL,     -- unix seconds
  last_sent INTEGER,
  skip_day TEXT,                -- local yyyy-mm-dd to skip (already trained)
  PRIMARY KEY (sub_id, kind)
);
CREATE INDEX IF NOT EXISTS rules_next ON rules(next_at);

-- per-IP hourly counter for the doctor proxy (/v1/doctor)
CREATE TABLE IF NOT EXISTS doctor_rl (
  id   TEXT NOT NULL,           -- client IP (CF-Connecting-IP)
  hour TEXT NOT NULL,           -- yyyy-mm-ddThh
  n    INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (id, hour)
);

-- how many reminders went out per subscription per local day (daily cap)
CREATE TABLE IF NOT EXISTS sent_day (
  sub_id TEXT NOT NULL,
  day    TEXT NOT NULL,          -- local yyyy-mm-dd
  n      INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (sub_id, day)
);
