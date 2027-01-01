-- SecurePrint Bharat — Milestone 2 bootstrap schema.
-- Apply only to the dedicated SecurePrint Supabase project.
-- This does not enable payments, physical printer commands, or automatic deletion.
create extension if not exists pgcrypto;
do $$ begin
  create type public.print_job_status as enum ('created','uploaded','awaiting_payment','authorized','queued','printing','completed','failed','cleanup_pending','cleaned');
exception when duplicate_object then null;
end $$;
create table if not exists public.print_jobs (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  document_name text not null default 'document.pdf',
  page_count integer not null check (page_count between 1 and 200),
  selected_pages integer[] not null,
  copies integer not null check (copies between 1 and 10),
  color_mode text not null check (color_mode in ('mono','colour')),
  sides text not null check (sides in ('single','double')),
  status public.print_job_status not null default 'created',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint selected_pages_not_empty check (cardinality(selected_pages) > 0)
);
create table if not exists public.document_objects (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null unique references public.print_jobs(id) on delete cascade,
  owner_id uuid not null references auth.users(id) on delete cascade,
  object_path text not null unique,
  mime_type text not null check (mime_type = 'application/pdf'),
  file_size_bytes bigint not null check (file_size_bytes between 1 and 5242880),
  sha256 text not null check (sha256 ~ '^[a-f0-9]{64}$'),
  lifecycle_status text not null default 'stored' check (lifecycle_status in ('stored','cleanup_pending','deleted','cleanup_failed')),
  created_at timestamptz not null default now()
);
alter table public.print_jobs enable row level security;
alter table public.document_objects enable row level security;
drop policy if exists "Customers read their print jobs" on public.print_jobs;
create policy "Customers read their print jobs" on public.print_jobs for select to authenticated using ((select auth.uid()) = owner_id);
drop policy if exists "Kiosk sessions create their print jobs" on public.print_jobs;
create policy "Kiosk sessions create their print jobs" on public.print_jobs for insert to authenticated with check ((select auth.uid()) = owner_id and status = 'uploaded');
drop policy if exists "Customers delete their unqueued print jobs" on public.print_jobs;
create policy "Customers delete their unqueued print jobs" on public.print_jobs for delete to authenticated using ((select auth.uid()) = owner_id and status in ('created','uploaded'));
drop policy if exists "Customers read their document metadata" on public.document_objects;
create policy "Customers read their document metadata" on public.document_objects for select to authenticated using ((select auth.uid()) = owner_id);
drop policy if exists "Kiosk sessions create their document metadata" on public.document_objects;
create policy "Kiosk sessions create their document metadata" on public.document_objects for insert to authenticated with check (
  (select auth.uid()) = owner_id and exists (select 1 from public.print_jobs j where j.id = job_id and j.owner_id = (select auth.uid()))
);
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('secureprint-documents','secureprint-documents',false,5242880,array['application/pdf'])
on conflict (id) do update set public=false,file_size_limit=5242880,allowed_mime_types=array['application/pdf'];
drop policy if exists "Kiosk sessions upload their own documents" on storage.objects;
create policy "Kiosk sessions upload their own documents" on storage.objects for insert to authenticated with check (
  bucket_id='secureprint-documents' and (storage.foldername(name))[1]=(select auth.uid())::text
);
drop policy if exists "Customers read their own documents" on storage.objects;
create policy "Customers read their own documents" on storage.objects for select to authenticated using (
  bucket_id='secureprint-documents' and (storage.foldername(name))[1]=(select auth.uid())::text
);
drop policy if exists "Customers delete their own documents" on storage.objects;
create policy "Customers delete their own documents" on storage.objects for delete to authenticated using (
  bucket_id='secureprint-documents' and (storage.foldername(name))[1]=(select auth.uid())::text
);
grant select,insert,delete on public.print_jobs to authenticated;
grant select,insert on public.document_objects to authenticated;
