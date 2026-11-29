CREATE TABLE IF NOT EXISTS comments (
  id TEXT PRIMARY KEY,
  post_id TEXT NOT NULL CHECK(length(post_id) BETWEEN 1 AND 120),
  author TEXT NOT NULL CHECK(length(author) BETWEEN 1 AND 60),
  body TEXT NOT NULL CHECK(length(body) BETWEEN 1 AND 2000),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  approved INTEGER NOT NULL DEFAULT 0 CHECK(approved IN (0,1))
);
CREATE INDEX IF NOT EXISTS comments_public ON comments(post_id, approved, created_at);
