-- HappyWan video generation jobs and uploaded assets

CREATE TABLE IF NOT EXISTS jobs (
  id TEXT PRIMARY KEY NOT NULL,
  mode TEXT NOT NULL CHECK (mode IN ('t2v', 'i2v', 'r2v', 'edit', 'extend')),
  model TEXT NOT NULL,
  prompt TEXT NOT NULL DEFAULT '',
  negative_prompt TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'queued'
    CHECK (status IN ('queued', 'running', 'succeeded', 'failed')),
  resolution TEXT NOT NULL DEFAULT '720p',
  aspect_ratio TEXT NOT NULL DEFAULT '16:9',
  duration INTEGER NOT NULL DEFAULT 5,
  audio INTEGER NOT NULL DEFAULT 1,
  input_keys TEXT NOT NULL DEFAULT '[]',
  output_key TEXT,
  error TEXT,
  provider_task_id TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_jobs_created_at ON jobs (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_jobs_status ON jobs (status);

CREATE TABLE IF NOT EXISTS assets (
  id TEXT PRIMARY KEY NOT NULL,
  job_id TEXT,
  kind TEXT NOT NULL CHECK (kind IN ('image', 'video', 'audio', 'output')),
  r2_key TEXT NOT NULL UNIQUE,
  content_type TEXT NOT NULL,
  size_bytes INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_assets_job_id ON assets (job_id);
