-- OffsetVerity schema. Every object is prefixed ov_ so it is purely ADDITIVE: it never touches tables, functions or
-- triggers that other apps sharing this Supabase project may already use. Run in Supabase: SQL Editor -> paste -> Run. Safe to re-run.
create extension if not exists pgcrypto;

-- ---------- helpers ----------
create or replace function public.ov_plan_credits(p text) returns int language sql immutable as $$
  select case p when 'team' then 200 when 'pro' then 50 when 'starter' then 15 else 3 end $$;

-- ---------- ov_profiles ----------
create table if not exists public.ov_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, company text, role text,
  plan text not null default 'free' check (plan in ('free','starter','pro','team')),
  plan_status text not null default 'active',
  created_at timestamptz not null default now()
);
alter table public.ov_profiles enable row level security;
drop policy if exists "ov_profiles read own" on public.ov_profiles;
create policy "ov_profiles read own" on public.ov_profiles for select using (auth.uid() = id);
drop policy if exists "ov_profiles insert own" on public.ov_profiles;
create policy "ov_profiles insert own" on public.ov_profiles for insert with check (auth.uid() = id and plan = 'free');
drop policy if exists "ov_profiles update own" on public.ov_profiles;
-- users may edit their details but can never change their own plan
create policy "ov_profiles update own" on public.ov_profiles for update using (auth.uid() = id)
  with check (auth.uid() = id and plan = (select p.plan from public.ov_profiles p where p.id = auth.uid()));

create or replace function public.ov_handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.ov_profiles (id, email, full_name, company, role)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'company', new.raw_user_meta_data->>'role')
  on conflict (id) do nothing;
  insert into public.ov_notifications (user_id, title, body) values (new.id, 'Welcome to OffsetVerity', 'Your workspace is ready. Rate your first project from the Ratings page.');
  return new;
exception when others then
  -- never block sign-up because of a profile/notification problem
  return new;
end $$;
drop trigger if exists ov_on_auth_user_created on auth.users;
create trigger ov_on_auth_user_created after insert on auth.users for each row execute function public.ov_handle_new_user();

-- ---------- ov_notifications ----------
create table if not exists public.ov_notifications (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null, body text, read boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.ov_notifications enable row level security;
drop policy if exists "notif own" on public.ov_notifications;
create policy "notif own" on public.ov_notifications for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ---------- public reference data (sample) ----------
create table if not exists public.ov_projects (
  id bigint primary key, name text not null, registry text, registry_id text, country_code text, country text,
  project_type text, vintage int, volume_kt int, status text, rating text, score int, price_usd numeric, summary text
);
create table if not exists public.ov_country_profiles (code text primary key, name text, risk_index int, factors jsonb, authorisation text, ca_ready boolean);
create table if not exists public.ov_price_series (id bigint generated always as identity primary key, month date, project_type text, tier text, price_usd numeric, issuance_kt int, retirements_kt int);
create table if not exists public.ov_commentary (id bigint generated always as identity primary key, published_on date, tags text[], title text, take text);
alter table public.ov_projects enable row level security; alter table public.ov_country_profiles enable row level security;
alter table public.ov_price_series enable row level security; alter table public.ov_commentary enable row level security;
do $$ declare t text; begin
  foreach t in array array['ov_projects','ov_country_profiles','ov_price_series','ov_commentary'] loop
    execute format('drop policy if exists "read all" on public.%I', t);
    execute format('create policy "read all" on public.%I for select using (true)', t);
  end loop; end $$;

-- ---------- ov_assessments (usage-limited) ----------
create table if not exists public.ov_assessments (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  project_id bigint references public.ov_projects(id) on delete set null,
  project_name text not null, project_type text, country text, registry text,
  inputs jsonb not null, pillar_scores jsonb not null, flags jsonb not null default '[]',
  score int not null, rating text not null, stage text not null default 'issued',
  rationale text, rationale_source text not null default 'rules', framework_version text not null default 'ov-1.0',
  created_at timestamptz not null default now()
);
alter table public.ov_assessments enable row level security;
drop policy if exists "assess read own" on public.ov_assessments;
create policy "assess read own" on public.ov_assessments for select using (auth.uid() = user_id);
drop policy if exists "assess insert own within credits" on public.ov_assessments;
create policy "assess insert own within credits" on public.ov_assessments for insert with check (
  auth.uid() = user_id and (
    select count(*) from public.ov_assessments a where a.user_id = auth.uid() and a.created_at >= date_trunc('month', now())
  ) < public.ov_plan_credits((select p.plan from public.ov_profiles p where p.id = auth.uid()))
);
drop policy if exists "assess delete own" on public.ov_assessments;
create policy "assess delete own" on public.ov_assessments for delete using (auth.uid() = user_id);

-- ---------- evidence (storage) ----------
create table if not exists public.ov_evidence_files (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  assessment_id bigint not null references public.ov_assessments(id) on delete cascade,
  path text not null, name text not null, size bigint, created_at timestamptz not null default now()
);
alter table public.ov_evidence_files enable row level security;
drop policy if exists "evidence own" on public.ov_evidence_files;
create policy "evidence own" on public.ov_evidence_files for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
insert into storage.buckets (id, name, public) values ('ov-evidence', 'ov-evidence', false) on conflict (id) do nothing;
drop policy if exists "evidence storage own" on storage.objects;
create policy "evidence storage own" on storage.objects for all
  using (bucket_id = 'ov-evidence' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'ov-evidence' and (storage.foldername(name))[1] = auth.uid()::text);

-- ---------- ov_watchlist / saved analyses ----------
create table if not exists public.ov_watchlist (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  project_id bigint not null references public.ov_projects(id) on delete cascade,
  created_at timestamptz not null default now(), primary key (user_id, project_id)
);
alter table public.ov_watchlist enable row level security;
drop policy if exists "watch own" on public.ov_watchlist;
create policy "watch own" on public.ov_watchlist for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create table if not exists public.ov_saved_analyses (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  kind text not null check (kind in ('eligibility','toolkit')), title text not null,
  input jsonb not null, result jsonb not null, created_at timestamptz not null default now()
);
alter table public.ov_saved_analyses enable row level security;
drop policy if exists "analyses own" on public.ov_saved_analyses;
create policy "analyses own" on public.ov_saved_analyses for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ---------- billing ----------
create table if not exists public.ov_subscriptions (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  plan text not null, status text not null default 'active', provider text not null default 'selar',
  provider_ref text, activated_at timestamptz not null default now(), activated_by text
);
alter table public.ov_subscriptions enable row level security;
drop policy if exists "subs read own" on public.ov_subscriptions;
create policy "subs read own" on public.ov_subscriptions for select using (auth.uid() = user_id);
-- no insert/update policy: only the service role (webhook) or ov_activate_plan() may write.

create table if not exists public.ov_payment_events (
  id bigint generated always as identity primary key, provider text, ref text unique, email text, plan text, raw jsonb, created_at timestamptz not null default now()
);
alter table public.ov_payment_events enable row level security; -- no policies: service role only

-- Trusted administrative activation. Run from the SQL editor (postgres role) after confirming a Selar payment:
--   select public.ov_activate_plan('buyer@email.com', 'pro', 'selar-order-ref');
create or replace function public.ov_activate_plan(p_email text, p_plan text, p_ref text default null, p_by text default 'admin') returns text
language plpgsql security definer set search_path = public as $$
declare uid uuid;
begin
  if p_plan not in ('starter','pro','team') then raise exception 'unknown plan %', p_plan; end if;
  select id into uid from auth.users where lower(email) = lower(p_email);
  if uid is null then raise exception 'no user with email %', p_email; end if;
  insert into public.ov_profiles (id, email, plan, plan_status) values (uid, lower(p_email), p_plan, 'active')
    on conflict (id) do update set plan = excluded.plan, plan_status = 'active';
  insert into public.ov_subscriptions (user_id, plan, provider_ref, activated_by) values (uid, p_plan, p_ref, p_by);
  insert into public.ov_notifications (user_id, title, body) values (uid, 'Plan activated', 'Your ' || p_plan || ' plan is now active.');
  return 'activated ' || p_plan || ' for ' || p_email;
end $$;
revoke all on function public.ov_activate_plan(text, text, text, text) from public, anon, authenticated;
grant execute on function public.ov_activate_plan(text, text, text, text) to service_role;

-- ---------- public forms ----------
create table if not exists public.ov_newsletter_subscribers (email text primary key, created_at timestamptz not null default now());
create table if not exists public.ov_contact_messages (id bigint generated always as identity primary key, name text, email text, company text, topic text, message text, created_at timestamptz not null default now());
alter table public.ov_newsletter_subscribers enable row level security; alter table public.ov_contact_messages enable row level security;
drop policy if exists "newsletter insert" on public.ov_newsletter_subscribers;
create policy "newsletter insert" on public.ov_newsletter_subscribers for insert with check (true);
drop policy if exists "contact insert" on public.ov_contact_messages;
create policy "contact insert" on public.ov_contact_messages for insert with check (true);
