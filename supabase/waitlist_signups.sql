-- Catch marketing site — waitlist capture
-- Public, INSERT-ONLY table. The anon key may hold read on nothing here:
-- no SELECT policy + no SELECT grant => nobody can read the list with the
-- public key. Only the service role (dashboard / server) can read it.
-- Duplicate emails are rejected by the unique index => PostgREST returns 409,
-- which the site treats as "already on the list".

create table if not exists public.waitlist_signups (
  id          uuid primary key default gen_random_uuid(),
  email       text not null,
  source      text,                         -- which form/page (hero, features, ...)
  referrer    text,                         -- document.referrer, if any
  created_at  timestamptz not null default now()
);

-- one row per email (case-insensitive)
create unique index if not exists waitlist_signups_email_unique
  on public.waitlist_signups (lower(email));

alter table public.waitlist_signups enable row level security;

-- Allow anonymous + logged-in visitors to INSERT only.
drop policy if exists "waitlist public insert" on public.waitlist_signups;
create policy "waitlist public insert"
  on public.waitlist_signups
  for insert
  to anon, authenticated
  with check (true);

-- Table grants: insert only, and only the columns a visitor should set.
grant insert (email, source, referrer) on public.waitlist_signups to anon, authenticated;
-- (No select/update/delete grants, and no select policy => list is private.)
