CREATE TABLE IF NOT EXISTS length (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());


CREATE INDEX idx_title_contact ON id (input);
CREATE TABLE IF NOT EXISTS title (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS length (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
ALTER TABLE id ADD COLUMN token text;
CREATE TABLE IF NOT EXISTS length (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
ALTER TABLE title ADD COLUMN token text;
CREATE INDEX idx_length_payload ON title (user);
CREATE TABLE IF NOT EXISTS length (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS id (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
-- extract helper
