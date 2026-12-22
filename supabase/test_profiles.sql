-- LOCAL throwaway PostgreSQL only. Never run this on your Supabase project.
create role anon; create role authenticated;
create schema auth;
create table auth.users (id uuid primary key, raw_user_meta_data jsonb);
create function auth.uid() returns uuid language sql as
  $$ select nullif(current_setting('test.uid', true), '')::uuid $$;
grant usage on schema auth, public to authenticated;
\i supabase/migrations/001_profiles.sql
insert into auth.users values
  ('00000000-0000-0000-0000-000000000001', '{"full_name":"A","role":"admin"}'),
  ('00000000-0000-0000-0000-000000000002', '{}');
select full_name, role from public.profiles order by id;
set role authenticated;
set test.uid = '00000000-0000-0000-0000-000000000001';
select count(*) as visible_rows from public.profiles;
update public.profiles set department = 'SE';
\echo 'The next statement MUST fail with permission denied:'
update public.profiles set role = 'admin';
