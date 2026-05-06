-- Run in Supabase SQL editor or via migration tooling.
create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid (),
  email text not null,
  source text not null default 'checkout',
  created_at timestamptz not null default now(),
  constraint waitlist_email_unique unique (email)
);

alter table public.waitlist enable row level security;

create policy "Allow anon insert on waitlist"
on public.waitlist for insert to anon
with check (true);

-- Optional: prevent public reads entirely (no select policy for anon).
