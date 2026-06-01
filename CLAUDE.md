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
