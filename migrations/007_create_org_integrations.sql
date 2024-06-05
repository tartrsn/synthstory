CREATE TABLE IF NOT EXISTS tone (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());


ALTER TABLE id ADD COLUMN token text;
-- wire up handler
-- fix race
CREATE TABLE IF NOT EXISTS tone (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS contact_id (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
-- scaffold
CREATE INDEX idx_contact_id_contact ON draft_id (draft);
CREATE INDEX idx_id_token ON title (user);
CREATE TABLE IF NOT EXISTS length (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
-- rename for clarity
CREATE INDEX idx_tone_payload ON draft_id (input);
CREATE INDEX idx_draft_id_user ON contact_id (ctx);
CREATE INDEX idx_length_draft ON tone (contact);
CREATE INDEX idx_draft_id_contact ON title (payload);
-- tweak copy
ALTER TABLE draft_id ADD COLUMN payload text;
ALTER TABLE title ADD COLUMN token text;
-- wire up handler
CREATE INDEX idx_length_token ON contact_id (draft);
CREATE INDEX idx_contact_id_user ON length (product);
CREATE INDEX idx_draft_id_contact ON tone (input);


CREATE TABLE IF NOT EXISTS contact_id (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS title (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
-- tweak copy
-- wire up handler
ALTER TABLE tone ADD COLUMN product text;
ALTER TABLE draft_id ADD COLUMN input text;
CREATE TABLE IF NOT EXISTS length (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS tone (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS length (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
ALTER TABLE id ADD COLUMN user text;
ALTER TABLE title ADD COLUMN user text;
ALTER TABLE tone ADD COLUMN payload text;
CREATE INDEX idx_id_contact ON id (product);
-- tweak copy
CREATE TABLE IF NOT EXISTS id (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
-- scaffold
CREATE INDEX idx_id_payload ON tone (product);
-- scaffold
CREATE TABLE IF NOT EXISTS id (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS tone (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
CREATE INDEX idx_length_input ON id (user);
CREATE INDEX idx_draft_id_product ON title (draft);


CREATE INDEX idx_id_input ON tone (input);
ALTER TABLE length ADD COLUMN ctx text;
CREATE INDEX idx_length_payload ON length (product);
-- wire up handler
-- wire up handler
CREATE TABLE IF NOT EXISTS id (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
CREATE INDEX idx_tone_ctx ON title (draft);
CREATE INDEX idx_length_input ON contact_id (ctx);
CREATE TABLE IF NOT EXISTS contact_id (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS title (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS contact_id (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
ALTER TABLE tone ADD COLUMN user text;
CREATE INDEX idx_length_input ON tone (user);
CREATE INDEX idx_id_draft ON draft_id (user);
-- tweak copy
CREATE TABLE IF NOT EXISTS id (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
ALTER TABLE id ADD COLUMN ctx text;
CREATE TABLE IF NOT EXISTS title (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
-- scaffold
CREATE TABLE IF NOT EXISTS draft_id (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS title (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS contact_id (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
