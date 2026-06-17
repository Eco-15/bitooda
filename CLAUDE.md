# Bitooda2 (ornn-replica)

Second-generation corporate site for BitOoda — AI-native market infrastructure. Institutional monochrome design with careers/job application system. Successor to Bitooda with streamlined architecture and Next.js 16.

## Stack

Next.js 16.2.6 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Supabase (job applications + resume storage) · Framer Motion 12 · Geist font

## Architecture

```
/ (home) — Hero, Larry Fink quote, vision, market layers, infrastructure, leadership
├── /careers — Job listings
│   └── /careers/[slug] — Role detail + application form → Supabase
├── /onboarding — Onboarding page
├── /privacy-policy, /terms-of-use, /disclosures, /complaints, /cybersecurity-notice — Legal
```

## Components (11)

| File | Purpose |
|------|---------|
| `ApplicationForm.tsx` | Job application form (name, email, phone, LinkedIn, resume upload) |
| `Button.tsx` | Reusable button with variants |
| `Footer.tsx` | Site footer with nav links |
| `LegalPage.tsx` | Legal page template + helpers (LegalSection, LegalH3, LegalP, LegalOL, etc.) |
| `Loader.tsx` | Loading splash screen with progress bar |
| `Nav.tsx` | Fixed header with scroll-aware transparency, mobile hamburger |
| `Reveal.tsx` | Framer Motion scroll-triggered fade animation |
| `Section.tsx` | Layout primitives (Container, Section, Eyebrow) |
| `TrinityMark.tsx` | SVG trinity mark logo (3 dots, 120° angles) |
| `TrinitySpin.tsx` | Spinning/hovering trinity mark variants |
| `Wordmark.tsx` | BitOoda text wordmark SVG |

## Content (`lib/content.ts`)

All site data as typed exports:
- **Navigation**: Home sections (Vision, Market, Leadership) + Careers
- **Team**: 4 leadership profiles (Timothy Kelly CEO, Tom Nath COO, Erika Liverani CFO, David Bellman researcher)
- **Market layers**: Commodity, Traditional Markets, Execution Assets
- **Product layers**: Markets & Derivatives, Credit & Tokenization, Advisory & Physical
- **Job roles**: Slug-based with title, location, department, responsibilities, qualifications

## Careers / Job Application Pipeline

```
/careers/[slug] → ApplicationForm (client component)
    → submitApplication() server action (app/careers/[slug]/actions.ts)
        → Validate inputs (name, email required; file type/size ≤5MB)
        → Upload resume to Supabase Storage (bucket: "resumes")
        → Insert record to job_applications table
        → Return success/error
```

## Database (Supabase)

**job_applications** table: id, created_at, role_slug, role_title, full_name, email, phone, linkedin_url, portfolio_url, cover_letter, resume_path, status (default: 'new')

**Storage**: `resumes` bucket (private), path format `{roleSlug}/{timestamp}-{filename}`, max 5MB, PDF/DOC/DOCX only.

## Design System

- Colors: paper (#fff), panel (#f5f5f5), ink (#000), muted, faint, line
- Fonts: Fraunces (serif display), Inter (sans body), Geist Mono, Fragment Mono
- Typography: `clamp()` for fluid scaling
- Animations: Framer Motion reveals, Trinity mark hover spin (120° spring)
- Aesthetic: Monochrome, institutional, minimal

## Environment

```
NEXT_PUBLIC_SUPABASE_URL       # Supabase project URL
SUPABASE_SERVICE_ROLE_KEY      # Service role key (server-only, bypasses RLS)
```

## Planned: KYC/AML Onboarding-as-Login (Microsoft/Azure)

Pivot to Microsoft Entra login + Azure database/Blob storage, remove Supabase, **hosting stays on Netlify**. Full spec: `KYC_ONBOARDING_PLAN.md`.

### Microsoft / Azure access — what to request from Liss

> **Liss** is BitOoda's cybersecurity provider and controls everything Microsoft/Azure. They provision the items below (or grant our developer the rights to). For each, we need the credential/connection artifact back — stored as secrets (Netlify env / Key Vault), never committed.

1. **Entra External ID tenant (customer login)** — CIAM tenant + sign-up/sign-in user flow allowing **all account types** (work/school, personal Microsoft, email) with email verification on. Who administers it?
2. **App registration** — client ID + client secret; redirect URIs `https://bitooda.io/api/auth/callback/microsoft-entra-id` and `http://localhost:3000/api/auth/callback/microsoft-entra-id`. Either they create it and share creds securely, or grant us **Application Administrator**. → `AUTH_MICROSOFT_ENTRA_ID_ID` / `_SECRET` / `_ISSUER`.
3. **Azure subscription + resource group + RBAC** — which subscription/RG to use, and a **Contributor** role scoped to that RG for our developer.
4. **Azure Database for PostgreSQL (Flexible Server)** — provisioned; admin or app DB user; **firewall rule** allowing our dev IP + Netlify egress (or private endpoint + Entra token auth). → `DATABASE_URL` connection string. *(This connection string alone is all that's needed to write the schema — Postgres uses user/password, no API token.)*
5. **Azure Storage account + private containers** (`kyc-documents`, `signed-agreements`, `resumes`) — access via account key/connection string, managed identity, or SAS. → `AZURE_STORAGE_CONNECTION_STRING`.
6. **Secrets handling** — do they require **Azure Key Vault**, or are encrypted Netlify env vars acceptable?
7. **Compliance for KYC PII** — required controls for storing identity documents: encryption at rest/in transit, **data residency/region**, **retention/deletion** policy, access logging/audit, who may view client docs.
8. **(Email) Outlook/Graph send-as** — to send onboarding emails from a specific M365 mailbox: grant **Mail.Send application permission** + admin consent, scoped to that one mailbox via an **Application Access Policy**. For marketing-scale bulk, use **Azure Communication Services – Email** instead (Exchange Online caps: ~10k recipients/day, 500/msg, 30 msg/min; EXO is not for bulk marketing).
