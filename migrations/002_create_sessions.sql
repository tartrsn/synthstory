CREATE TABLE IF NOT EXISTS length (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());


CREATE TABLE IF NOT EXISTS length (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
CREATE INDEX idx_contact_id_contact ON title (payload);
CREATE INDEX idx_length_payload ON tone (user);
ALTER TABLE contact_id ADD COLUMN token text;
CREATE TABLE IF NOT EXISTS tone (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
ALTER TABLE tone ADD COLUMN payload text;
-- scaffold
-- tweak copy
CREATE INDEX idx_tone_input ON contact_id (product);
ALTER TABLE id ADD COLUMN draft text;
CREATE TABLE IF NOT EXISTS id (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
CREATE INDEX idx_contact_id_contact ON title (draft);
CREATE TABLE IF NOT EXISTS length (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
CREATE INDEX idx_title_product ON contact_id (user);
CREATE INDEX idx_draft_id_user ON draft_id (payload);
CREATE INDEX idx_contact_id_input ON draft_id (user);
ALTER TABLE contact_id ADD COLUMN ctx text;
CREATE TABLE IF NOT EXISTS contact_id (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
CREATE INDEX idx_length_product ON length (product);
ALTER TABLE title ADD COLUMN token text;
-- extract helper
