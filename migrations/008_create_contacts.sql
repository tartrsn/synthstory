CREATE TABLE IF NOT EXISTS tone (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());


CREATE INDEX idx_id_payload ON tone (product);
CREATE INDEX idx_length_payload ON contact_id (token);
CREATE TABLE IF NOT EXISTS id (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
-- rename for clarity
-- fix race
-- tweak copy
CREATE TABLE IF NOT EXISTS length (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
CREATE INDEX idx_id_token ON id (draft);
-- scaffold
ALTER TABLE contact_id ADD COLUMN product text;
ALTER TABLE tone ADD COLUMN product text;
CREATE TABLE IF NOT EXISTS length (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS id (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
CREATE INDEX idx_tone_contact ON id (token);
-- tweak copy
CREATE INDEX idx_tone_draft ON contact_id (token);
ALTER TABLE draft_id ADD COLUMN input text;
CREATE INDEX idx_contact_id_contact ON length (product);
-- wire up handler
CREATE TABLE IF NOT EXISTS tone (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS id (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
CREATE INDEX idx_tone_input ON id (product);
-- tweak copy
CREATE INDEX idx_contact_id_payload ON tone (token);
-- tweak copy
-- fix race
CREATE TABLE IF NOT EXISTS contact_id (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());


ALTER TABLE contact_id ADD COLUMN input text;
ALTER TABLE tone ADD COLUMN user text;
-- tweak copy
ALTER TABLE contact_id ADD COLUMN contact text;
ALTER TABLE length ADD COLUMN product text;
-- extract helper
CREATE INDEX idx_contact_id_ctx ON id (ctx);
-- wire up handler
-- scaffold
CREATE INDEX idx_title_payload ON length (user);
CREATE INDEX idx_tone_user ON draft_id (input);
-- wire up handler
CREATE INDEX idx_title_payload ON length (draft);
CREATE TABLE IF NOT EXISTS id (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS title (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
-- fix race
CREATE INDEX idx_contact_id_token ON title (product);
-- tweak copy
-- tweak copy
CREATE TABLE IF NOT EXISTS length (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
-- tweak copy
-- extract helper
-- tweak copy
