/* ---- STEP 1: helper functions ---- */
create or replace function public.current_admin_email() returns text
language sql stable security definer set search_path = public as $$
  select coalesce(auth.jwt() ->> 'email', '');
$$;

create or replace function public.is_super_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admin_users
    where email = public.current_admin_email()
      and role = 'super_admin' and active = true);
$$;

create or replace function public.is_editor() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admin_users
    where email = public.current_admin_email()
      and role in ('super_admin','editor') and active = true);
$$;

create or replace function public.is_moderator() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admin_users
    where email = public.current_admin_email()
      and role in ('super_admin','editor','moderator') and active = true);
$$;

/* ---- STEP 2: admin registry ---- */
create table if not exists public.admin_users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  role text not null default 'moderator'
    check (role in ('super_admin','editor','moderator')),
  active boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;
create policy "staff can view admin list" on public.admin_users
  for select to authenticated using (public.is_moderator());
create policy "only super admins manage admins" on public.admin_users
  for all to authenticated using (public.is_super_admin()) with check (public.is_super_admin());

insert into public.admin_users (email, role) values
  ('olalereissy@gmail.com', 'super_admin')
on conflict (email) do nothing;

/* ---- STEP 3: swap blanket write policies for role-scoped ones ----
   Moderator = approve comments, mark messages read, set application status.
   Editor    = everything moderator does + create/edit/delete content.
   Super     = everything + manage admin users.                              */

-- Content tables: editors only
drop policy if exists "admins write posts" on public.blog_posts;
create policy "editors write posts" on public.blog_posts
  for all to authenticated using (public.is_editor()) with check (public.is_editor());

drop policy if exists "admins write testimonials" on public.testimonials;
create policy "editors write testimonials" on public.testimonials
  for all to authenticated using (public.is_editor()) with check (public.is_editor());

drop policy if exists "admins write gallery" on public.gallery;
create policy "editors write gallery" on public.gallery
  for all to authenticated using (public.is_editor()) with check (public.is_editor());

drop policy if exists "admins write jobs" on public.jobs;
create policy "editors write jobs" on public.jobs
  for all to authenticated using (public.is_editor()) with check (public.is_editor());

drop policy if exists "admins write marquee" on public.marquee_messages;
create policy "editors write marquee" on public.marquee_messages
  for all to authenticated using (public.is_editor()) with check (public.is_editor());

drop policy if exists "admin write impact_stats" on public.impact_stats;
create policy "editors write impact_stats" on public.impact_stats
  for all to authenticated using (public.is_editor()) with check (public.is_editor());

-- Moderation tables: moderators and above
drop policy if exists "admins moderate comments" on public.blog_comments;
create policy "moderators moderate comments" on public.blog_comments
  for update to authenticated using (public.is_moderator()) with check (public.is_moderator());
create policy "editors delete comments" on public.blog_comments
  for delete to authenticated using (public.is_editor());

drop policy if exists "admins manage messages" on public.contact_messages;
create policy "moderators manage messages" on public.contact_messages
  for select to authenticated using (public.is_moderator());
create policy "moderators update messages" on public.contact_messages
  for update to authenticated using (public.is_moderator()) with check (public.is_moderator());
create policy "editors delete messages" on public.contact_messages
  for delete to authenticated using (public.is_editor());

drop policy if exists "admins manage applications" on public.job_applications;
create policy "moderators manage applications" on public.job_applications
  for select to authenticated using (public.is_moderator());
create policy "moderators update applications" on public.job_applications
  for update to authenticated using (public.is_moderator()) with check (public.is_moderator());
create policy "editors delete applications" on public.job_applications
  for delete to authenticated using (public.is_editor());

-- Audit: staff read, staff insert, nobody update/delete (stays immutable)
drop policy if exists "admins read audit" on public.admin_audit_logs;
create policy "staff read audit" on public.admin_audit_logs
  for select to authenticated using (public.is_moderator());
drop policy if exists "admins insert audit" on public.admin_audit_logs;
create policy "staff insert audit" on public.admin_audit_logs
  for insert to authenticated with check (public.is_moderator());

/* ---- STEP 4 (later): add / change / disable an admin ----
   1) Create their LOGIN in Supabase Dashboard → Authentication → Users → Add user.
   2) Then register their ROLE here:                                          */
-- insert into public.admin_users (email, role) values ('name@evworldafrica.com', 'editor');
-- update public.admin_users set role = 'moderator' where email = 'name@evworldafrica.com';
-- update public.admin_users set active = false where email = 'name@evworldafrica.com';  -- revoke access instantly

/* ---- OPTIONAL quick variant: pure email whitelist, no roles ---- */
-- create or replace function public.is_admin_email() returns boolean
-- language sql stable security definer set search_path = public as $$
--   select coalesce(auth.jwt() ->> 'email','') in
--     ('olalereissy@gmail.com','ceo@evworldafrica.com');
-- $$;