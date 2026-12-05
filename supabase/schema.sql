-- ============================================================================
-- SASIDHAR PORTFOLIO — SUPABASE CONTACT DATABASE SCHEMA & RLS POLICIES
-- Run this script once in Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================================

create extension if not exists "pgcrypto";

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) >= 2 and char_length(name) <= 120),
  email text not null check (email ~* '^[^\s@]+@[^\s@]+\.[^\s@]+$' and char_length(email) <= 254),
  subject text not null check (char_length(trim(subject)) >= 3 and char_length(subject) <= 200),
  message text not null check (char_length(trim(message)) >= 10 and char_length(message) <= 5000),
  status text not null default 'unread' check (status in ('unread', 'read', 'archived')),
  created_at timestamptz not null default now()
);

create index if not exists idx_contact_messages_created_at
  on public.contact_messages (created_at desc);

create index if not exists idx_contact_messages_status
  on public.contact_messages (status);

-- Enable Row Level Security
alter table public.contact_messages enable row level security;

-- 1. Anyone visiting your portfolio (anon or authenticated) can submit a message
drop policy if exists "Allow public contact submissions" on public.contact_messages;
create policy "Allow public contact submissions"
  on public.contact_messages
  for insert
  to anon, authenticated
  with check (
    status = 'unread'
  );

-- 2. Only logged-in portfolio admin (authenticated user) can read messages
drop policy if exists "Allow authenticated read access" on public.contact_messages;
create policy "Allow authenticated read access"
  on public.contact_messages
  for select
  to authenticated
  using (true);

-- 3. Only logged-in portfolio admin can update status (unread / read / archived)
drop policy if exists "Allow authenticated status updates" on public.contact_messages;
create policy "Allow authenticated status updates"
  on public.contact_messages
  for update
  to authenticated
  using (true)
  with check (status in ('unread', 'read', 'archived'));

-- 4. Only logged-in portfolio admin can delete messages
drop policy if exists "Allow authenticated delete" on public.contact_messages;
create policy "Allow authenticated delete"
  on public.contact_messages
  for delete
  to authenticated
  using (true);
