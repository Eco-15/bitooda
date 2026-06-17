# Request to Liss — Azure/Entra foundations for KYC onboarding

> Send-ready ask covering everything needed to start the gated client-onboarding build on `bitooda.io`. Source of truth: `KYC_ONBOARDING_PLAN.md`. Hosting stays on Netlify; we only need Microsoft Entra (login) + Azure (data/files).

---

**Subject:** BitOoda client portal — Azure/Entra setup we need to begin

Hi Liss,

We're starting the gated client-onboarding flow on the BitOoda site (account → email verification → admin approval → KYC/AML document collection → signed agreements). Login will go through **Microsoft Entra**, data will live in **Azure** (Postgres + Blob Storage), and the site stays hosted on **Netlify** (`bitooda.io`) — so we just need our app to call Microsoft/Azure over the network.

**First, one question that sets the pace:** for each item below, would you prefer to **provision it and hand us the credential/connection artifact**, or **grant our developer scoped rights to provision it ourselves**? Either works — we just want the fastest path. Every credential below will be stored as a secret (Netlify env / Key Vault), never committed to code.

**What we need (in priority order):**

1. **Azure subscription + resource group + RBAC** — which subscription/RG should we use, and can our developer get a **Contributor** role scoped to that RG? (This one unblocks the most — with it we can stand up items 4–5 ourselves.)

2. **Entra External ID tenant (customer/CIAM login)** — a sign-up/sign-in user flow that allows **all account types** (work/school, personal Microsoft, and email), with **email verification on**. Who will administer this tenant?

3. **App registration** — client ID + client secret, with redirect URIs:
   - `https://bitooda.io/api/auth/callback/microsoft-entra-id`
   - `http://localhost:3000/api/auth/callback/microsoft-entra-id`
   Either share the credentials with us securely, or grant **Application Administrator** so we create it. (Gives us `AUTH_MICROSOFT_ENTRA_ID_ID` / `_SECRET` / `_ISSUER`.)

4. **Azure Database for PostgreSQL (Flexible Server)** — provisioned, with an admin or dedicated app DB user, and a firewall rule allowing our developer's IP + Netlify egress (or a private endpoint). We need the **connection string** (`DATABASE_URL`). *This single connection string is all we need to create the database tables — Postgres uses user/password, no API token — so if anything can be fast-tracked, this is the one that lets us show concrete progress first.*

5. **Azure Storage account + three private containers** — `kyc-documents`, `signed-agreements`, `resumes` — with access via connection string, managed identity, or SAS. (Gives us `AZURE_STORAGE_CONNECTION_STRING`.)

**A few decisions we'd like your guidance on (these affect how we build, not whether we start):**

- **Secrets storage** — do you require **Azure Key Vault**, or are encrypted **Netlify environment variables** acceptable for these credentials?
- **KYC PII controls** — what's required for storing client identity documents: encryption at rest/in transit, **data residency / region**, **retention & deletion** policy, access logging/audit, and who is permitted to view client documents?
- **Postgres auth mode** — are you comfortable with a username/password connection string, or do you want **Entra token-based** auth on the database (more secure, a bit more setup)?
- **Onboarding email** — to send onboarding emails from a BitOoda mailbox, can you grant **Mail.Send** application permission (admin consent) scoped to one M365 mailbox via an Application Access Policy? (For any bulk/marketing volume we'd use Azure Communication Services Email instead.)

Happy to hop on a call to walk through any of this. Thanks!

— [Your name]

---

## Internal notes (not part of the message)

- **DocuSign** is deferred (P4) — no need to request anything from Liss now.
- Once #4 (`DATABASE_URL`) lands, the first milestone is running `db/schema.sql` (5 tables) — independent of everything else.
- Map of artifacts → env vars: app reg → `AUTH_MICROSOFT_ENTRA_ID_ID/_SECRET/_ISSUER`; Postgres → `DATABASE_URL`; Storage → `AZURE_STORAGE_CONNECTION_STRING`; plus `AUTH_SECRET` (we generate).
