-- Keep operator addresses out of the client, repository and exposed schemas.
create schema if not exists dsalgolab_private;
revoke all on schema dsalgolab_private from public, anon, authenticated;
create table dsalgolab_private.admin_grants (
  email text primary key check (email = lower(trim(email)) and email <> '')
);
alter table dsalgolab_private.admin_grants enable row level security;
revoke all on dsalgolab_private.admin_grants from public, anon, authenticated;

create function dsalgolab_private.verified_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from auth.users u
    join auth.sessions s on s.user_id = u.id
    join dsalgolab_private.admin_grants a on a.email = lower(u.email)
    where u.id = auth.uid()
      and s.id::text = auth.jwt()->>'session_id'
      and (s.not_after is null or s.not_after > now())
      and u.email_confirmed_at is not null
      and u.deleted_at is null and not u.is_anonymous
      and (u.banned_until is null or u.banned_until <= now())
      and lower(auth.jwt()->>'email') = a.email
      and auth.jwt()->>'client_id' is null
  );
$$;
revoke all on function dsalgolab_private.verified_admin() from public, anon;
grant usage on schema dsalgolab_private to authenticated;
grant execute on function dsalgolab_private.verified_admin() to authenticated;

create function public.dsalgolab_is_admin() returns boolean
language sql stable security invoker set search_path = '' as $$
  select dsalgolab_private.verified_admin();
$$;
revoke all on function public.dsalgolab_is_admin() from public, anon;
grant execute on function public.dsalgolab_is_admin() to authenticated;
-- Even if a client is later granted table privileges, deny direct access.
create policy deny_client_access on dsalgolab_private.admin_grants
  as restrictive for all to anon, authenticated using (false) with check (false);

-- Recheck the grant on every read. Return counts only, leaving individual
-- progress records under the existing owner-only policies.
create function dsalgolab_private.course_activity() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  if not dsalgolab_private.verified_admin() then
    raise insufficient_privilege using message = 'Admin access required';
  end if;
  return (
    select jsonb_build_object(
      'synced', count(*),
      'recent', count(*) filter (where updated_at >= now() - interval '7 days')
    )
    from public.dsalgolab_progress
  );
end;
$$;
revoke all on function dsalgolab_private.course_activity() from public, anon;
grant execute on function dsalgolab_private.course_activity() to authenticated;

create function public.dsalgolab_course_activity() returns jsonb
language sql stable security invoker set search_path = '' as $$
  select dsalgolab_private.course_activity();
$$;
revoke all on function public.dsalgolab_course_activity() from public, anon;
grant execute on function public.dsalgolab_course_activity() to authenticated;
