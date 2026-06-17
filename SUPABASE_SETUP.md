# Supabase setup — job applications

The `/careers/[slug]` page submits applications through a Next.js server action
(`app/careers/[slug]/actions.ts`) that writes to a Supabase `job_applications`
table and uploads resumes to a `resumes` storage bucket using the service-role
key from the server.

## 1. Env vars

Copy `.env.local.example` to `.env.local` and fill in the two values:

```
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
SUPABASE_SERVICE_ROLE_KEY=<service_role key from Project Settings → API>
```

The service-role key bypasses RLS and is **server-only** — it is imported only
by `lib/supabase-server.ts`, which is marked `import "server-only"`.

For deployment, set both variables in **Netlify → Site settings → Environment
variables** (the `NEXT_PUBLIC_*` one must be present at build time).

## 2. Database table

Run this SQL once in Supabase → SQL Editor:

```sql
create table public.job_applications (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  role_slug     text not null,
  role_title    text not null,
  full_name     text not null,
  email         text not null,
  phone         text,
  linkedin_url  text,
  portfolio_url text,
  cover_letter  text,
  resume_path   text,
  status        text not null default 'new'
);

-- Server action uses the service-role key, which bypasses RLS.
-- Enabling RLS without a permissive insert policy is still recommended so
-- anon/authenticated clients can't write directly.
alter table public.job_applications enable row level security;
```

## 3. Storage bucket for resumes

Run in Supabase → SQL Editor:

```sql
insert into storage.buckets (id, name, public)
values ('resumes', 'resumes', false)
on conflict (id) do nothing;
```

Keep the bucket **private**. The server action uploads with the service-role
key, which has full storage access. To let your team download resumes, either
use the Supabase dashboard, or generate signed URLs server-side.

## 4. Local testing

1. `npm run dev`
2. Visit `http://localhost:3000/careers/founding-role`
3. Submit the form. A row should appear in `job_applications` and the resume
   (if attached) under `resumes/<role-slug>/<timestamp>-<filename>`.

If the env vars aren't set, the action returns a clear error message.

## 5. Validation already enforced server-side

- `full_name` required
- `email` must match a basic pattern
- `resume`, if provided, must be PDF/DOC/DOCX and ≤ 5 MB
- Request body limit is set to 5 MB in `next.config.ts` (`serverActions.bodySizeLimit`)
