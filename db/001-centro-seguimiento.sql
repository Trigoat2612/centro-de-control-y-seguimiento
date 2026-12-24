-- Ejecutar únicamente en una rama de desarrollo confirmada. Sin datos privados.
BEGIN;
CREATE SCHEMA IF NOT EXISTS centro_seguimiento;
CREATE TABLE IF NOT EXISTS centro_seguimiento.source_accounts (
 id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, label text NOT NULL,
 email text NOT NULL UNIQUE, connection_state text NOT NULL DEFAULT 'No conectada',
 last_sync_at timestamptz, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS centro_seguimiento.tasks (
 id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, subject_key text UNIQUE NOT NULL,
 title text NOT NULL, area text NOT NULL, state text NOT NULL DEFAULT 'Pendiente',
 priority text NOT NULL DEFAULT 'No priorizada', next_action text, source_url text,
 updated_at timestamptz NOT NULL DEFAULT now(), created_at timestamptz NOT NULL DEFAULT now(),
 CHECK(state IN ('Pendiente','En atención','En espera','Por validar','Programado','Solución reportada','Cerrado')),
 CHECK(priority IN ('Crítica','Alta','Media','Baja','No priorizada'))
);
CREATE TABLE IF NOT EXISTS centro_seguimiento.drive_routes (
 id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, drive_id text NOT NULL UNIQUE, title text NOT NULL,
 category text NOT NULL, specialty text, url text NOT NULL, verified_at timestamptz
);
CREATE TABLE IF NOT EXISTS centro_seguimiento.integrations (
 id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, name text NOT NULL, specialty text NOT NULL,
 state text NOT NULL DEFAULT 'Por mapear', priority text NOT NULL DEFAULT 'No priorizada',
 evidence_url text, external_catalog_key text, updated_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(specialty,name)
);
CREATE TABLE IF NOT EXISTS centro_seguimiento.message_evidence (
 id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, account_id bigint NOT NULL REFERENCES centro_seguimiento.source_accounts(id),
 message_id text NOT NULL, thread_id text, message_date timestamptz, source_url text NOT NULL,
 subject text, summary text, UNIQUE(account_id,message_id)
);
CREATE TABLE IF NOT EXISTS centro_seguimiento.task_evidence (
 task_id bigint NOT NULL REFERENCES centro_seguimiento.tasks(id),
 evidence_id bigint NOT NULL REFERENCES centro_seguimiento.message_evidence(id),
 PRIMARY KEY(task_id,evidence_id)
);
CREATE TABLE IF NOT EXISTS centro_seguimiento.integration_tasks (
 integration_id bigint REFERENCES centro_seguimiento.integrations(id),
 task_id bigint REFERENCES centro_seguimiento.tasks(id), PRIMARY KEY(integration_id,task_id)
);
CREATE TABLE IF NOT EXISTS centro_seguimiento.integration_routes (
 integration_id bigint REFERENCES centro_seguimiento.integrations(id),
 route_id bigint REFERENCES centro_seguimiento.drive_routes(id), PRIMARY KEY(integration_id,route_id)
);
CREATE TABLE IF NOT EXISTS centro_seguimiento.task_history (
 id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, task_id bigint NOT NULL REFERENCES centro_seguimiento.tasks(id),
 prior_state text, proposed_state text NOT NULL, reason text NOT NULL,
 evidence_id bigint REFERENCES centro_seguimiento.message_evidence(id), confirmed_at timestamptz,
 created_at timestamptz NOT NULL DEFAULT now()
);
COMMIT;
