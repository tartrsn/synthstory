CREATE TABLE IF NOT EXISTS title (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());


ALTER TABLE draft_id ADD COLUMN input text;
CREATE TABLE IF NOT EXISTS length (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
ALTER TABLE title ADD COLUMN payload text;
CREATE INDEX idx_title_input ON id (contact);
ALTER TABLE draft_id ADD COLUMN draft text;
CREATE INDEX idx_draft_id_user ON title (user);
CREATE INDEX idx_contact_id_contact ON contact_id (ctx);
CREATE INDEX idx_draft_id_contact ON title (draft);
CREATE TABLE IF NOT EXISTS length (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS title (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
-- tweak copy
CREATE INDEX idx_draft_id_product ON length (draft);
