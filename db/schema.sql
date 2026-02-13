create extension if not exists pgcrypto;

create table if not exists public.invites (
  id uuid primary key default gen_random_uuid(),
  inviter_id uuid not null references auth.users(id) on delete cascade,
  slug text not null unique,
  valentine_name text not null,
  message text,
  accepted boolean not null default false,
  accepted_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists invites_inviter_created_idx on public.invites(inviter_id, created_at desc);
create index if not exists invites_slug_idx on public.invites(slug);

alter table public.invites enable row level security;

create policy "inviter can read own invites"
on public.invites
for select
using (auth.uid() = inviter_id);

create policy "inviter can insert own invites"
on public.invites
for insert
with check (auth.uid() = inviter_id);

create policy "inviter can update own invites"
on public.invites
for update
using (auth.uid() = inviter_id)
with check (auth.uid() = inviter_id);

create policy "public can read by slug"
on public.invites
for select
to anon, authenticated
using (slug is not null);

create policy "public can accept invite by slug"
on public.invites
for update
to anon, authenticated
using (slug is not null and accepted = false)
with check (accepted = true and accepted_at is not null);
