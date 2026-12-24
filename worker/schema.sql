CREATE TABLE IF NOT EXISTS visits (
  id INTEGER PRIMARY KEY,
  at TEXT NOT NULL DEFAULT (datetime('now')),
  path TEXT NOT NULL,
  ref TEXT NOT NULL,
  referrer TEXT NOT NULL,
  lang TEXT NOT NULL,
  device TEXT NOT NULL,
  country TEXT NOT NULL,
  city TEXT NOT NULL,
  network TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS visits_at ON visits (at);
