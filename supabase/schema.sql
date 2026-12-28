-- Avenore Agency Supabase Schema (Postgres 17)
-- Project: cphbqppswddctwgepbjw

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

revoke all on public.admin_users from anon, authenticated;
grant select on public.admin_users to authenticated;

drop policy if exists "Admins can read own membership" on public.admin_users;
create policy "Admins can read own membership"
  on public.admin_users
  for select
  to authenticated
  using ( (select auth.uid()) = user_id );

create table if not exists public.site_content (
  id text primary key check (id = 'default'),
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id) on delete set null
);

create index if not exists site_content_updated_by_idx
  on public.site_content (updated_by);

alter table public.site_content enable row level security;

revoke all on public.site_content from anon, authenticated;
grant select on public.site_content to anon, authenticated;
grant insert, update on public.site_content to authenticated;

drop policy if exists "Public can read site content" on public.site_content;
create policy "Public can read site content"
  on public.site_content
  for select
  to anon, authenticated
  using ( id = 'default' );

drop policy if exists "Admins can insert site content" on public.site_content;
create policy "Admins can insert site content"
  on public.site_content
  for insert
  to authenticated
  with check (
    id = 'default'
    and exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can update site content" on public.site_content;
create policy "Admins can update site content"
  on public.site_content
  for update
  to authenticated
  using (
    exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    )
  )
  with check (
    id = 'default'
    and exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    )
  );

create table if not exists public.articles (
  id text primary key,
  slug text not null unique,
  status text not null default 'draft' check (status in ('published', 'draft')),
  category jsonb not null default '{"en":"","ar":""}'::jsonb,
  publish_date text not null default to_char(now(), 'YYYY-MM-DD'),
  read_time jsonb not null default '{"en":"3 min read","ar":"3 دقائق قراءة"}'::jsonb,
  title jsonb not null default '{"en":"","ar":""}'::jsonb,
  excerpt jsonb not null default '{"en":"","ar":""}'::jsonb,
  content jsonb not null default '{"en":[],"ar":[]}'::jsonb,
  cover_image text not null default '',
  related_service_slug text not null default '',
  related_case_id text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists articles_status_date_idx
  on public.articles (status, publish_date desc);

alter table public.articles enable row level security;

revoke all on public.articles from anon, authenticated;
grant select on public.articles to anon, authenticated;
grant insert, update, delete on public.articles to authenticated;

drop policy if exists "Public reads published articles and admins read all" on public.articles;
create policy "Public reads published articles and admins read all"
  on public.articles
  for select
  to anon, authenticated
  using (
    status = 'published'
    or exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can insert articles" on public.articles;
create policy "Admins can insert articles"
  on public.articles
  for insert
  to authenticated
  with check (
    exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can update articles" on public.articles;
create policy "Admins can update articles"
  on public.articles
  for update
  to authenticated
  using (
    exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can delete articles" on public.articles;
create policy "Admins can delete articles"
  on public.articles
  for delete
  to authenticated
  using (
    exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    )
  );

create or replace function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists site_content_set_updated_at on public.site_content;
create trigger site_content_set_updated_at
  before update on public.site_content
  for each row execute function public.set_updated_at();

drop trigger if exists articles_set_updated_at on public.articles;
create trigger articles_set_updated_at
  before update on public.articles
  for each row execute function public.set_updated_at();

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'site-media',
  'site-media',
  true,
  5242880,
  array['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml', 'image/gif']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Admins can read site media" on storage.objects;
create policy "Admins can read site media"
  on storage.objects
  for select
  to authenticated
  using (
    bucket_id = 'site-media'
    and exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can upload site media" on storage.objects;
create policy "Admins can upload site media"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'site-media'
    and exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can update site media" on storage.objects;
create policy "Admins can update site media"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'site-media'
    and exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    )
  )
  with check (
    bucket_id = 'site-media'
    and exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can delete site media" on storage.objects;
create policy "Admins can delete site media"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'site-media'
    and exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    )
  );

-- To grant a user created in Supabase Authentication -> Users admin access, run:
-- insert into public.admin_users (user_id, email)
-- select id, email from auth.users where email = 'admin@avenoreagency.com'
-- on conflict (user_id) do nothing;
