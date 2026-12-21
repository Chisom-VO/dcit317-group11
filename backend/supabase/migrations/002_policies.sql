-- =====================================================================
-- 002_policies.sql : who can read and write what (Row Level Security)
-- Owner: backend
-- Supabase exposes tables to the browser, so these rules ARE the security.
-- =====================================================================

alter table public.departments enable row level security;
alter table public.courses     enable row level security;
alter table public.profiles    enable row level security;
alter table public.resources   enable row level security;

-- Helper: is the current user a lecturer?
create or replace function public.is_lecturer()
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'lecturer');
$$;

-- Departments and courses: anyone can read. Only lecturers can add courses.
create policy "departments are public" on public.departments for select using (true);
create policy "courses are public"     on public.courses     for select using (true);
create policy "lecturers add courses"  on public.courses     for insert to authenticated with check (public.is_lecturer());

-- Profiles: logged-in users can see profiles; you can only edit your own.
-- TODO: stop users changing their own role (e.g. a trigger, or a column-level grant).
create policy "profiles readable"   on public.profiles for select to authenticated using (true);
create policy "edit own profile"    on public.profiles for update to authenticated using (id = auth.uid());

-- Resources:
--   everyone sees verified ones; uploaders see their own pending ones; lecturers see all.
create policy "read resources" on public.resources for select using (
  status = 'verified' or uploaded_by = auth.uid() or public.is_lecturer()
);
--   any logged-in user can upload, but it always starts as 'pending'.
create policy "upload resources" on public.resources for insert to authenticated with check (
  uploaded_by = auth.uid() and status = 'pending'
);
--   only lecturers can verify/reject.
create policy "lecturers review" on public.resources for update to authenticated
  using (public.is_lecturer()) with check (public.is_lecturer());
--   uploaders can delete their own pending uploads; lecturers can delete any.
create policy "delete resources" on public.resources for delete to authenticated using (
  (uploaded_by = auth.uid() and status = 'pending') or public.is_lecturer()
);
