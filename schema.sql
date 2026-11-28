-- Teach Me Kids: initial database schema.
-- Run in Supabase SQL Editor after creating a new project.
-- Review and adapt retention, consent, and access policies before production.

create extension if not exists pgcrypto;

create table if not exists public.admission_requests (
  id uuid primary key default gen_random_uuid(),
  parent_name text not null,
  phone text not null,
  email text,
  child_name text not null,
  birth_date date,
  requested_program text not null check (requested_program in ('KG1','KG2','KG3')),
  notes text,
  status text not null default 'new'
    check (status in ('new','reviewing','needs_info','accepted','rejected','completed')),
  created_at timestamptz not null default now()
);

-- Parent and staff profiles. Supabase Auth user IDs are the primary key.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null default 'parent' check (role in ('parent','teacher','admin')),
  phone text,
  created_at timestamptz not null default now()
);

create table if not exists public.children (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid not null references public.profiles(id) on delete cascade,
  child_name text not null,
  program text not null check (program in ('KG1','KG2','KG3')),
  birth_date date,
  created_at timestamptz not null default now()
);

create table if not exists public.attendance (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references public.children(id) on delete cascade,
  attendance_date date not null,
  status text not null check (status in ('present','absent','late','excused')),
  note text,
  created_at timestamptz not null default now(),
  unique(child_id, attendance_date)
);

create table if not exists public.child_reports (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references public.children(id) on delete cascade,
  report_period text not null,
  language_communication text,
  cognitive_development text,
  social_emotional text,
  physical_development text,
  creativity text,
  strengths text,
  next_steps text,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.admission_requests enable row level security;
alter table public.profiles enable row level security;
alter table public.children enable row level security;
alter table public.attendance enable row level security;
alter table public.child_reports enable row level security;
alter table public.announcements enable row level security;

-- Admission requests are inserted by the server using the service-role key.
-- Do not add a public SELECT policy to this table.
create policy "Users can read own profile"
on public.profiles for select to authenticated
using (id = auth.uid());

create policy "Users can update own profile"
on public.profiles for update to authenticated
using (id = auth.uid()) with check (id = auth.uid());

create policy "Parents can read own children"
on public.children for select to authenticated
using (parent_id = auth.uid());

create policy "Parents can read attendance for own children"
on public.attendance for select to authenticated
using (exists (
  select 1 from public.children c
  where c.id = attendance.child_id and c.parent_id = auth.uid()
));

create policy "Parents can read reports for own children"
on public.child_reports for select to authenticated
using (exists (
  select 1 from public.children c
  where c.id = child_reports.child_id and c.parent_id = auth.uid()
));

create policy "Authenticated users can read published announcements"
on public.announcements for select to authenticated
using (published = true);

-- Staff/admin write policies must be added only after a trusted staff onboarding
-- process is implemented. Never allow a public user to self-assign an admin role.
