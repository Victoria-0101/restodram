-- RESTODRAM INT'L (RESTODRAM) — Initial schema + RLS
-- Run in Supabase SQL editor (or via CLI migrations).

-- Extensions
create extension if not exists pgcrypto;

-- Enums
do $$
begin
  if not exists (select 1 from pg_type where typname = 'film_type') then
    create type public.film_type as enum ('spirit_filled_movie', 'street_drama_skit');
  end if;
  if not exists (select 1 from pg_type where typname = 'outreach_type') then
    create type public.outreach_type as enum ('village_outreach', 'secondary_school_mission', 'street_crusade');
  end if;
  if not exists (select 1 from pg_type where typname = 'org_type') then
    create type public.org_type as enum ('school', 'church', 'other');
  end if;
  if not exists (select 1 from pg_type where typname = 'app_role') then
    create type public.app_role as enum ('admin', 'editor', 'viewer');
  end if;
end $$;

-- Profiles (linked to auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  role public.app_role not null default 'viewer',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists profiles_role_idx on public.profiles(role);

-- Updated-at helper
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at
before update on public.profiles
for each row execute procedure public.set_updated_at();

-- Auto-create profile row on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name'),
    new.raw_user_meta_data->>'avatar_url'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

-- Admin check (RLS helper)
create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select exists (
    select 1
    from public.profiles p
    where p.id = auth.uid()
      and p.role = 'admin'
  );
$$;

-- Films
create table if not exists public.films (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  type public.film_type not null,
  category text,
  description text,
  video_url text not null,
  thumbnail text,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists films_type_idx on public.films(type);
create index if not exists films_published_idx on public.films(is_published);
create index if not exists films_title_idx on public.films using gin (to_tsvector('simple', title));

drop trigger if exists set_films_updated_at on public.films;
create trigger set_films_updated_at
before update on public.films
for each row execute procedure public.set_updated_at();

-- Outreach logs
create table if not exists public.outreach_logs (
  id uuid primary key default gen_random_uuid(),
  location text not null,
  type public.outreach_type not null,
  souls_won integer not null default 0 check (souls_won >= 0),
  date date not null,
  gallery_images text[] not null default '{}',
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists outreach_logs_type_idx on public.outreach_logs(type);
create index if not exists outreach_logs_date_idx on public.outreach_logs(date desc);

drop trigger if exists set_outreach_logs_updated_at on public.outreach_logs;
create trigger set_outreach_logs_updated_at
before update on public.outreach_logs
for each row execute procedure public.set_updated_at();

-- Booking requests (lead capture)
create table if not exists public.booking_requests (
  id uuid primary key default gen_random_uuid(),
  organization_name text not null,
  contact_person text not null,
  email text,
  phone text,
  organization_type public.org_type not null default 'other',
  preferred_date date,
  event_location text,
  ministry_brief text,
  status text not null default 'new' check (status in ('new', 'contacted', 'scheduled', 'closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists booking_requests_status_idx on public.booking_requests(status);
create index if not exists booking_requests_created_at_idx on public.booking_requests(created_at desc);

drop trigger if exists set_booking_requests_updated_at on public.booking_requests;
create trigger set_booking_requests_updated_at
before update on public.booking_requests
for each row execute procedure public.set_updated_at();

-- ============
-- RLS POLICIES
-- ============

alter table public.profiles enable row level security;
alter table public.films enable row level security;
alter table public.outreach_logs enable row level security;
alter table public.booking_requests enable row level security;

-- Profiles:
-- - user can read/update own profile
-- - admin can read/update all
drop policy if exists "profiles_select_own_or_admin" on public.profiles;
create policy "profiles_select_own_or_admin"
on public.profiles for select
using (auth.uid() = id or public.is_admin());

drop policy if exists "profiles_update_own_or_admin" on public.profiles;
create policy "profiles_update_own_or_admin"
on public.profiles for update
using (auth.uid() = id or public.is_admin())
with check (auth.uid() = id or public.is_admin());

drop policy if exists "profiles_insert_admin_only" on public.profiles;
create policy "profiles_insert_admin_only"
on public.profiles for insert
with check (public.is_admin());

drop policy if exists "profiles_delete_admin_only" on public.profiles;
create policy "profiles_delete_admin_only"
on public.profiles for delete
using (public.is_admin());

-- Films:
-- - public can read published films
-- - admin can manage all rows (insert/update/delete + read everything)
drop policy if exists "films_select_published_public" on public.films;
create policy "films_select_published_public"
on public.films for select
using (is_published = true or public.is_admin());

drop policy if exists "films_insert_admin_only" on public.films;
create policy "films_insert_admin_only"
on public.films for insert
with check (public.is_admin());

drop policy if exists "films_update_admin_only" on public.films;
create policy "films_update_admin_only"
on public.films for update
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "films_delete_admin_only" on public.films;
create policy "films_delete_admin_only"
on public.films for delete
using (public.is_admin());

-- Outreach logs:
-- - public can read
-- - admin can manage
drop policy if exists "outreach_select_public" on public.outreach_logs;
create policy "outreach_select_public"
on public.outreach_logs for select
using (true);

drop policy if exists "outreach_insert_admin_only" on public.outreach_logs;
create policy "outreach_insert_admin_only"
on public.outreach_logs for insert
with check (public.is_admin());

drop policy if exists "outreach_update_admin_only" on public.outreach_logs;
create policy "outreach_update_admin_only"
on public.outreach_logs for update
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "outreach_delete_admin_only" on public.outreach_logs;
create policy "outreach_delete_admin_only"
on public.outreach_logs for delete
using (public.is_admin());

-- Booking requests:
-- - public can submit (insert)
-- - only admin can read/manage
drop policy if exists "booking_insert_public" on public.booking_requests;
create policy "booking_insert_public"
on public.booking_requests for insert
with check (true);

drop policy if exists "booking_select_admin_only" on public.booking_requests;
create policy "booking_select_admin_only"
on public.booking_requests for select
using (public.is_admin());

drop policy if exists "booking_update_admin_only" on public.booking_requests;
create policy "booking_update_admin_only"
on public.booking_requests for update
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "booking_delete_admin_only" on public.booking_requests;
create policy "booking_delete_admin_only"
on public.booking_requests for delete
using (public.is_admin());

