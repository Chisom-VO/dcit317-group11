-- =====================================================================
-- 001_schema.sql : tables for the Campus E-Learning & Resource Sharing Hub
-- Owner: backend
-- Run in Supabase dashboard > SQL Editor (paste and click Run), in order:
--   001_schema.sql, 002_policies.sql, 003_storage.sql, then ../seed.sql
-- =====================================================================

-- ---------- Departments ----------
create table if not exists public.departments (
  id         bigint generated always as identity primary key,
  name       text not null unique,          -- e.g. 'Computer Science'
  created_at timestamptz not null default now()
);

-- ---------- Courses (the course-code repository) ----------
create table if not exists public.courses (
  id            bigint generated always as identity primary key,
  code          text not null unique,        -- e.g. 'DCIT317'
  title         text not null,
  department_id bigint not null references public.departments(id),
  level         int  not null check (level in (100, 200, 300, 400)),
  semester      int  not null check (semester in (1, 2)),
  created_at    timestamptz not null default now()
);

-- ---------- Profiles (one row per user; adds role on top of Supabase Auth) ----------
create table if not exists public.profiles (
  id            uuid primary key references auth.users(id) on delete cascade,
  full_name     text,
  role          text not null default 'student' check (role in ('student', 'lecturer')),
  department_id bigint references public.departments(id),
  created_at    timestamptz not null default now()
);

-- Create a profile automatically when someone signs up.
-- The frontend passes full_name and role in the sign-up metadata.
-- TODO (team decision): right now anyone can sign up as 'lecturer'.
--   Safer: always insert 'student' here and promote lecturers by hand.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, role)
  values (
    new.id,
    new.raw_user_meta_data ->> 'full_name',
    coalesce(nullif(new.raw_user_meta_data ->> 'role', ''), 'student')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- Resources (uploaded PDFs, slides, past questions) ----------
create table if not exists public.resources (
  id                    uuid primary key default gen_random_uuid(),
  course_id             bigint not null references public.courses(id) on delete cascade,
  title                 text not null,
  resource_type         text not null check (resource_type in ('notes', 'slides', 'past_question')),
  file_path             text not null,     -- path in the 'resources' storage bucket
  file_size_bytes       bigint,
  compressed_file_path  text,              -- path in 'resources-compressed' bucket (low-bandwidth mode)
  compressed_size_bytes bigint,
  file_hash             text unique,       -- duplicate prevention: same file can't be uploaded twice
  uploaded_by           uuid references public.profiles(id) on delete set null,
  status                text not null default 'pending' check (status in ('pending', 'verified', 'rejected')),
  verified_by           uuid references public.profiles(id) on delete set null,
  verified_at           timestamptz,
  download_count        int not null default 0,
  created_at            timestamptz not null default now(),
  -- Full-text search over the title (used by search later)
  search_vector         tsvector generated always as (to_tsvector('english', coalesce(title, ''))) stored
);

create index if not exists resources_course_idx on public.resources (course_id);
create index if not exists resources_status_idx on public.resources (status);
create index if not exists resources_search_idx on public.resources using gin (search_vector);

-- ---------- Views the frontend reads from ----------
-- These flatten joins so the frontend gets course_code / department as plain columns.
-- security_invoker = on means the views respect the row-level security in 002_policies.sql.
create or replace view public.courses_view
with (security_invoker = on) as
select c.id, c.code, c.title, d.name as department, c.level, c.semester
from public.courses c
join public.departments d on d.id = c.department_id;

create or replace view public.resources_view
with (security_invoker = on) as
select r.*, c.code as course_code, c.title as course_title, c.level, c.semester, d.name as department
from public.resources r
join public.courses c on c.id = r.course_id
join public.departments d on d.id = c.department_id;
