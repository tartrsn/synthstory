CREATE TABLE IF NOT EXISTS title (id uuid PRIMARY KEY, created_at timestamptz DEFAULT now());


-- extract helper
CREATE INDEX idx_length_payload ON tone (draft);
ALTER TABLE length ADD COLUMN product text;
CREATE INDEX idx_title_payload ON title (input);
CREATE INDEX idx_title_draft ON id (input);
