# KYC/AML Onboarding-as-Login — Full Microsoft/Azure Build

> Build plan / scaffold spec. Status: **not started** — pending Azure foundations (see "Azure prerequisites").
> Login = Microsoft Entra. Data = Azure. Hosting **stays on Netlify**.

## Context

BitOoda needs gated client access on the site (`ornn-replica`, Next.js 16): a visitor **creates an account → email is verified → a BitOoda admin approves them → they're sent through an onboarding wizard** that collects KYC/AML documents and captures signed agreements (clickwrap now, DocuSign later). Today the app has **no auth at all** — Supabase is used only via a server-only service-role client for the anonymous careers form.

Per decisions: this is a **pivot to Microsoft/Azure for auth + data** — drop Supabase entirely, log in through **Microsoft (Entra External ID, all account types)**, store data in **Azure**, files in **Azure Blob Storage**, and migrate the existing careers form off Supabase. **Hosting stays on Netlify** (`bitooda.io`) — the Netlify-hosted Next.js app simply calls Microsoft Entra and Azure services over the network. Goal of this first build: a working scaffold of the whole flow (auth → approval → onboarding → agreements), with DocuSign as a drop-in later.

### Confirmed decisions
- **Identity:** Microsoft Entra External ID (CIAM), all account types (work/school + personal + email).
- **Approval:** email verification (handled by Entra sign-up) **plus** manual admin approval before onboarding unlocks.
- **E-sign:** clickwrap MVP behind a pluggable provider interface; DocuSign wired in a later phase.
- **KYC docs:** collected in onboarding → Azure Blob (private).
- **Scope:** remove Supabase entirely (incl. careers migration). **Keep Netlify hosting** — no host migration.

### Recommended stack (swappable)
- **Auth/session:** Auth.js v5 (`next-auth@beta`) with the **Microsoft Entra ID** provider. Identity is 100% Microsoft; Auth.js handles Next App Router sessions/cookies/CSRF. (Purist alternative: MSAL Node — more Microsoft-native, more wiring.)
- **DB:** **Azure Database for PostgreSQL (Flexible Server)** via `pg`. (Alt: Azure SQL, or Cosmos DB.)
- **Files:** **Azure Blob Storage** via `@azure/storage-blob` (private containers + short-lived SAS URLs for admin review).
- **Hosting:** **unchanged — stays on Netlify** (`bitooda.io`). Auth.js + Azure SDKs run inside Netlify's Next.js serverless functions; only env vars + Entra redirect URIs need adding.

## Azure prerequisites (provision before/alongside coding)
1. Azure subscription + resource group.
2. **Entra External ID** tenant; sign-up/sign-in user flow (email + social/all account types, email verification on); **app registration** with redirect URIs for `https://bitooda.io/api/auth/callback/microsoft-entra-id` and `http://localhost:3000/...`.
3. **Azure Database for PostgreSQL Flexible Server** (+ firewall/allow Netlify egress, connection string).
4. **Azure Storage account** + private containers: `kyc-documents`, `signed-agreements`, `resumes`.
5. (Later) DocuSign developer account → integration key, RSA keypair, account id.

### What's needed just to write/run the schema
PostgreSQL authenticates with **username + password (a connection string)** — no API token. To create the tables you only need:
- The Flexible Server provisioned + admin user/password (or a dedicated app user).
- A **firewall rule** allowing the IP that runs the SQL (your machine, or "Allow Azure services").
- The database name.

`DATABASE_URL` shape:
```
postgresql://<admin-user>:<password>@<server-name>.postgres.database.azure.com:5432/<db-name>?sslmode=require
```
Get it in Azure Portal → Postgres server → **Connection strings**. Run `db/schema.sql` via `psql` or a migrate script. (Microsoft-native option: Entra token auth on Postgres instead of a password — more secure, more setup.)

## Data model (Postgres)
- `accounts` — `id uuid pk`, `entra_oid text unique`, `email`, `full_name`, `company`, `account_type`, `role` (`user`/`admin`), `status` (`pending`/`approved`/`rejected`/`onboarded`), `created_at`, `email_verified_at`, `approved_at`, `approved_by`.
- `onboarding` — `account_id fk`, `status` (`not_started`/`in_progress`/`completed`), `current_step`, `updated_at`. (May fold into `accounts`.)
- `kyc_documents` — `id`, `account_id fk`, `doc_type` (`gov_id`/`proof_address`/`entity_formation`/`other`), `blob_path`, `original_filename`, `content_type`, `size`, `status`, `uploaded_at`.
- `agreements` — `id`, `account_id fk`, `agreement_key` + `version`, `provider` (`clickwrap`/`docusign`), `status` (`pending`/`signed`/`declined`), `accepted_at`, `ip`, `user_agent`, `envelope_id` (DocuSign), `document_path` (Blob).
- `audit_log` — `id`, `account_id`, `actor`, `action`, `detail jsonb`, `created_at` (KYC/AML trail).

SQL lives in `db/schema.sql` (+ a tiny migrate script). Replaces `SUPABASE_SETUP.md`.

## Routes & files (App Router)
```
middleware.ts                         # session check + route protection (/onboarding, /portal, /admin)
lib/
  auth.ts                             # Auth.js config: Entra provider + session/jwt callbacks (attach account id/status/role)
  db.ts                               # pg Pool + query helpers (replaces lib/supabase-server.ts)
  blob.ts                             # Azure Blob client: upload + signed (SAS) download URL
  accounts.ts / kyc.ts / agreements.ts# data-access modules
  agreement-provider.ts               # interface { startSigning(), recordAcceptance() }; clickwrap impl now, docusign later
app/
  api/auth/[...nextauth]/route.ts     # Auth.js handlers
  login/page.tsx                      # "Continue with Microsoft" (signIn)
  (authed)/layout.tsx                 # require session; load account; redirect by status
  (authed)/onboarding/
    page.tsx                          # wizard router by status/current_step
    pending/page.tsx  rejected/page.tsx
    kyc/page.tsx + actions.ts         # doc upload → Blob + kyc_documents
    agreements/page.tsx + actions.ts  # render agreement (reuse LegalPage), clickwrap accept
    complete/page.tsx
  (authed)/portal/page.tsx            # placeholder authenticated home post-onboarding
  (authed)/admin/page.tsx             # role=admin: pending list
  (authed)/admin/[accountId]/page.tsx + actions.ts  # review KYC (SAS links), approve/reject
  careers/[slug]/actions.ts           # REWRITTEN to Azure (pg insert + Blob upload)
```

## Reuse from existing codebase
- **Server-action + `useActionState` form pattern** and the `{ ok, message }` state machine from `app/careers/[slug]/actions.ts` and `components/ApplicationForm.tsx` — clone for KYC upload and agreement actions.
- **Form styling classes** (`labelCls`, `inputCls`, `fileCls`, ink submit button) from `ApplicationForm.tsx`.
- **Design primitives**: `components/Section.tsx` (Container/Section/Eyebrow), `Button.tsx`, `Reveal.tsx`, theme tokens in `app/globals.css` (paper/ink/muted/faint/line; Fraunces/Inter/Geist).
- **`components/LegalPage.tsx`** (LegalSection/LegalP/…) to render agreement text on the e-sign step.
- **Repurpose `app/onboarding/page.tsx`** (currently a static 3-step marketing page) into the gated wizard entry; keep its Inquire/steps copy as the pre-login marketing version or fold in.
- Extend **`components/Nav.tsx`** (+ `navItems` in `lib/content.ts`) with auth-aware Login / Account / Sign-out.

## Flow / gating logic
1. `/login` → `signIn('microsoft-entra-id')` → Entra hosted sign-up/sign-in (verifies email) → callback.
2. Auth.js `signIn`/`jwt` callback **upserts `accounts`** from Entra claims (`oid`, `email`, `name`); new users `status=pending`.
3. `(authed)/layout.tsx` + `middleware.ts` route by status: `pending`→`/onboarding/pending`; `rejected`→`/onboarding/rejected`; `approved`→`/onboarding` wizard; `onboarded`→`/portal`.
4. **Admin** (`role=admin`, seeded via DB) reviews `pending` accounts at `/admin`, opens KYC docs via SAS links, sets `approved`/`rejected` (+ `audit_log`).
5. Approved user completes wizard: **KYC upload → disclosures → clickwrap agreements** → `status=onboarded`.

## Dependencies
- **Add:** `next-auth@beta`, `pg` (+`@types/pg`), `@azure/storage-blob`, `@azure/identity` (managed-identity option), `zod` (validation).
- **Remove:** `@supabase/supabase-js`, `lib/supabase-server.ts`, `SUPABASE_SETUP.md`.
- **Env (Azure):** `AUTH_SECRET`, `AUTH_MICROSOFT_ENTRA_ID_ID/SECRET/ISSUER`, `DATABASE_URL`, `AZURE_STORAGE_CONNECTION_STRING`; later `DOCUSIGN_*`. Update `.env.local.example` + set the same vars in **Netlify env**. Keep `next.config.ts` server-action `bodySizeLimit` (no `standalone`/Docker needed — Netlify builds as today).

## Build phases (scaffold first, then iterate)
- **P0 — Azure foundations:** provision Entra External ID + app reg, Postgres, Storage; load `db/schema.sql`; collect env. (Optional: Bicep IaC in `infra/`.)
- **P1 — Auth + accounts scaffold:** Auth.js Entra login, account upsert, middleware gating, `pending`/`approved`/`rejected` screens, admin approve/reject page. *Login works end-to-end.*
- **P2 — Onboarding wizard:** KYC upload → Blob, disclosures, **clickwrap** agreements via `agreement-provider`, complete → `/portal`.
- **P3 — Careers migration + Supabase removal:** new `job_applications` table + `resumes` container; rewrite `careers/[slug]/actions.ts` to Azure; delete Supabase. (Deploys on Netlify as usual.)
- **P4 — DocuSign (later):** implement DocuSign `agreement-provider` (JWT auth, envelope from template, embedded signing view, Connect webhook → mark signed + store PDF in `signed-agreements`).

## Verification
- **Auth:** run locally (`next dev`) with Entra dev app reg; click "Continue with Microsoft", confirm an `accounts` row is created `pending` and you're routed to `/onboarding/pending`.
- **Approval:** flip `status=approved` via admin page (and via SQL); confirm wizard unlocks.
- **KYC:** upload a test PDF → verify object in the `kyc-documents` container + `kyc_documents` row; admin can open it via a working SAS link.
- **Agreements:** complete clickwrap → `agreements` row `signed` with ip/ua/timestamp; `status` → `onboarded`; `/portal` reachable.
- **Careers migration:** submit the careers form → row in Azure `job_applications` + resume in `resumes` container; confirm no Supabase calls remain (`grep -ri supabase` is clean).
- **Netlify deploy:** push a Netlify deploy preview with the Azure/Entra env vars set; confirm Microsoft login callback works against the deployed domain (Entra redirect URI).
- **Security checks:** unauthenticated access to `/onboarding|/portal|/admin` redirects to `/login`; non-admin blocked from `/admin`; blob containers are private (direct URL 403, SAS works).
