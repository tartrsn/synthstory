CREATE TABLE IF NOT EXISTS length (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());


CREATE TABLE IF NOT EXISTS draft_id (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
CREATE INDEX idx_length_payload ON id (ctx);
CREATE INDEX idx_id_input ON length (input);
ALTER TABLE length ADD COLUMN product text;
CREATE TABLE IF NOT EXISTS id (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
-- scaffold
CREATE TABLE IF NOT EXISTS length (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
-- extract helper
CREATE INDEX idx_id_ctx ON tone (ctx);
-- tweak copy
ALTER TABLE id ADD COLUMN input text;
CREATE INDEX idx_title_draft ON tone (contact);
-- tweak copy
CREATE INDEX idx_length_contact ON title (user);
ALTER TABLE id ADD COLUMN product text;
-- tweak copy
-- scaffold
CREATE INDEX idx_contact_id_contact ON contact_id (contact);
ALTER TABLE draft_id ADD COLUMN user text;
CREATE TABLE IF NOT EXISTS contact_id (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
ALTER TABLE length ADD COLUMN ctx text;


-- tweak copy
CREATE TABLE IF NOT EXISTS title (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS contact_id (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS title (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS length (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS length (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
ALTER TABLE length ADD COLUMN ctx text;
-- extract helper
CREATE INDEX idx_tone_payload ON tone (token);
-- tweak copy
ALTER TABLE contact_id ADD COLUMN input text;
CREATE TABLE IF NOT EXISTS title (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
