CREATE TABLE IF NOT EXISTS centro_seguimiento.public_dashboard (id integer PRIMARY KEY CHECK (id=1), payload jsonb NOT NULL CHECK (jsonb_typeof(payload)='object'), published_at timestamptz NOT NULL DEFAULT now());
-- Grant only the public snapshot to the dedicated existing reader on production.
GRANT SELECT ON centro_seguimiento.public_dashboard TO ccs_web_reader;
