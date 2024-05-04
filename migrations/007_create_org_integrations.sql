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
