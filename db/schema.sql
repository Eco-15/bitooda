-- KYC/AML onboarding schema (Azure Database for PostgreSQL — Flexible Server).
-- Run once: psql "$DATABASE_URL" -f db/schema.sql   (idempotent; safe to re-run).
-- Data model per KYC_ONBOARDING_PLAN.md. Replaces SUPABASE_SETUP.md.

-- gen_random_uuid() is built into PostgreSQL core since v13 (no pgcrypto needed).

-- Identity + approval state. One row per Entra user.
create table if not exists accounts (
  id                uuid primary key default gen_random_uuid(),
  entra_oid         text unique not null,           -- Entra object id (oid claim)
  email             text,
  full_name         text,
  company           text,
  account_type      text,                            -- work/school | personal | email
  role              text not null default 'user'     check (role   in ('user','admin')),
  status            text not null default 'pending'  check (status in ('pending','approved','rejected','onboarded')),
  created_at        timestamptz not null default now(),
  email_verified_at timestamptz,
  approved_at       timestamptz,
  approved_by       uuid references accounts(id)
);

-- Onboarding wizard progress (kept separate; may fold into accounts later).
create table if not exists onboarding (
  account_id    uuid primary key references accounts(id) on delete cascade,
  status        text not null default 'not_started' check (status in ('not_started','in_progress','completed')),
  current_step  text,
  updated_at    timestamptz not null default now()
);

-- KYC/AML documents — file lives in Azure Blob, row holds metadata + pointer.
create table if not exists kyc_documents (
  id                uuid primary key default gen_random_uuid(),
  account_id        uuid not null references accounts(id) on delete cascade,
  doc_type          text not null check (doc_type in ('gov_id','proof_address','entity_formation','other')),
  blob_path         text not null,                   -- path within the kyc-documents container
  original_filename text,
  content_type      text,
  size              bigint,
  status            text not null default 'uploaded' check (status in ('uploaded','accepted','rejected')),
  uploaded_at       timestamptz not null default now()
);
create index if not exists kyc_documents_account_id_idx on kyc_documents(account_id);

-- Signed agreements (clickwrap now, DocuSign later via the same table).
create table if not exists agreements (
  id            uuid primary key default gen_random_uuid(),
  account_id    uuid not null references accounts(id) on delete cascade,
  agreement_key text not null,                        -- e.g. 'terms-of-use'
  version       text not null,
  provider      text not null default 'clickwrap' check (provider in ('clickwrap','docusign')),
  status        text not null default 'pending'   check (status   in ('pending','signed','declined')),
  accepted_at   timestamptz,
  ip            text,
  user_agent    text,
  envelope_id   text,                                 -- DocuSign envelope id (later)
  document_path text                                  -- signed PDF in signed-agreements container (later)
);
create index if not exists agreements_account_id_idx on agreements(account_id);

-- Append-only KYC/AML audit trail.
create table if not exists audit_log (
  id         uuid primary key default gen_random_uuid(),
  account_id uuid references accounts(id) on delete set null,
  actor      text,                                    -- who performed the action
  action     text not null,
  detail     jsonb,
  created_at timestamptz not null default now()
);
create index if not exists audit_log_account_id_idx on audit_log(account_id);

-- ── Internal Desk (CRM / ops) ────────────────────────────────────────────────
-- Companies / accounts in the CRM sense. `account_id` links to a KYC account.
create table if not exists companies (
  id               uuid primary key default gen_random_uuid(),
  name             text not null,
  domain           text,
  kind             text not null default 'prospect' check (kind in ('client','prospect','counterparty','partner','other')),
  stage            text not null default 'lead'     check (stage in ('lead','contacted','onboarding','active','dormant')),
  account_id       uuid references accounts(id) on delete set null,
  owner_account_id uuid references accounts(id) on delete set null,
  notes            text,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
create index if not exists companies_kind_idx  on companies(kind);
create index if not exists companies_stage_idx on companies(stage);

-- Unified people / contacts database.
create table if not exists people (
  id          uuid primary key default gen_random_uuid(),
  full_name   text not null,
  email       text,
  phone       text,
  title       text,
  company_id  uuid references companies(id) on delete set null,
  tags        text[] not null default '{}',
  source      text,
  notes       text,
  created_at  timestamptz not null default now()
);
create index if not exists people_company_id_idx on people(company_id);
create index if not exists people_email_idx       on people(email);

-- Investor / LP tracker with a raise pipeline.
create table if not exists investors (
  id                uuid primary key default gen_random_uuid(),
  name              text not null,
  firm              text,
  kind              text not null default 'vc'       check (kind  in ('angel','vc','strategic','lp','family_office')),
  stage             text not null default 'prospect' check (stage in ('prospect','pitched','diligence','committed','wired','passed')),
  commitment_amount numeric(14,2),
  allocation_amount numeric(14,2),
  lead_person_id    uuid references people(id)    on delete set null,
  owner_account_id  uuid references accounts(id)  on delete set null,
  notes             text,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);
create index if not exists investors_stage_idx on investors(stage);

-- Tasks / follow-ups, optionally attached to any CRM record.
create table if not exists tasks (
  id                  uuid primary key default gen_random_uuid(),
  title               text not null,
  due_date            date,
  status              text not null default 'open' check (status in ('open','done')),
  assignee_account_id uuid references accounts(id) on delete set null,
  related_type        text check (related_type in ('company','person','investor')),
  related_id          uuid,
  created_at          timestamptz not null default now()
);
create index if not exists tasks_status_idx  on tasks(status);
create index if not exists tasks_related_idx on tasks(related_type, related_id);

-- Activity timeline (notes/calls/emails/meetings) attached to a CRM record.
create table if not exists activities (
  id               uuid primary key default gen_random_uuid(),
  kind             text not null default 'note' check (kind in ('note','call','email','meeting')),
  body             text not null,
  related_type     text not null check (related_type in ('company','person','investor')),
  related_id       uuid not null,
  actor_account_id uuid references accounts(id) on delete set null,
  created_at       timestamptz not null default now()
);
create index if not exists activities_related_idx on activities(related_type, related_id);
create index if not exists activities_created_idx on activities(created_at desc);

-- Allow investors to be "unstaged" (blank pipeline stage). NULL satisfies the
-- stage CHECK; the 'prospect' default still applies to desk-created investors.
alter table investors alter column stage drop not null;

-- Link a person/contact directly to an investor (mirrors people.company_id).
alter table people add column if not exists investor_id uuid references investors(id) on delete set null;
create index if not exists people_investor_id_idx on people(investor_id);
