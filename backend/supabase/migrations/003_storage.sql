-- =====================================================================
-- 003_storage.sql : file storage buckets for uploads
-- Owner: backend
-- 'resources'            = original files (private, downloaded via signed links)
-- 'resources-compressed' = smaller copies for low-bandwidth mode
-- =====================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('resources', 'resources', false, 20971520,  -- 20 MB
   array['application/pdf',
         'application/vnd.ms-powerpoint',
         'application/vnd.openxmlformats-officedocument.presentationml.presentation']),
  ('resources-compressed', 'resources-compressed', false, 20971520, array['application/pdf'])
on conflict (id) do nothing;

-- Logged-in users can upload originals.
create policy "authenticated upload" on storage.objects for insert to authenticated
  with check (bucket_id = 'resources');

-- Anyone can download (the app only shows links to resources they're allowed to see).
-- TODO: tighten to only files whose resource row is verified.
create policy "download files" on storage.objects for select
  using (bucket_id in ('resources', 'resources-compressed'));
