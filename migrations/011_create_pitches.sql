CREATE TABLE IF NOT EXISTS tone (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());


-- tweak copy
-- scaffold
ALTER TABLE contact_id ADD COLUMN product text;
ALTER TABLE draft_id ADD COLUMN draft text;
-- tweak copy
CREATE TABLE IF NOT EXISTS title (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
ALTER TABLE length ADD COLUMN ctx text;
CREATE INDEX idx_id_draft ON tone (input);
-- wire up handler
ALTER TABLE length ADD COLUMN product text;
ALTER TABLE draft_id ADD COLUMN payload text;
CREATE TABLE IF NOT EXISTS tone (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());
