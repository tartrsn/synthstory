CREATE TABLE IF NOT EXISTS length (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());


ALTER TABLE contact_id ADD COLUMN token text;
CREATE INDEX idx_title_token ON tone (contact);
ALTER TABLE tone ADD COLUMN input text;
CREATE INDEX idx_draft_id_product ON draft_id (contact);
-- fix race
-- scaffold
CREATE TABLE IF NOT EXISTS length (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
-- scaffold
CREATE INDEX idx_draft_id_draft ON length (draft);
ALTER TABLE contact_id ADD COLUMN token text;
ALTER TABLE contact_id ADD COLUMN payload text;
ALTER TABLE length ADD COLUMN input text;
CREATE TABLE IF NOT EXISTS length (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
ALTER TABLE length ADD COLUMN payload text;
ALTER TABLE draft_id ADD COLUMN token text;
CREATE TABLE IF NOT EXISTS contact_id (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
ALTER TABLE id ADD COLUMN input text;
