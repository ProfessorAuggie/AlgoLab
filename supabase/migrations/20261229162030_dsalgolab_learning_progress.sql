-- One private record per learner. A reset updates the payload, keeping the
-- revision so an older tab cannot overwrite a more recent change by mistake.
create table public.dsalgolab_progress (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  payload jsonb not null default '{}'::jsonb
    check (jsonb_typeof(payload) = 'object' and octet_length(payload::text) <= 262144),
  revision integer not null default 1 check (revision > 0),
  updated_at timestamptz not null default now()
);

alter table public.dsalgolab_progress enable row level security;
alter table public.dsalgolab_progress force row level security;
revoke all on public.dsalgolab_progress from public, anon, authenticated;
grant select, insert (user_id, payload), update (payload)
  on public.dsalgolab_progress to authenticated;

create policy read_own_progress on public.dsalgolab_progress
  for select to authenticated using (user_id = (select auth.uid()));
create policy insert_own_progress on public.dsalgolab_progress
  for insert to authenticated with check (user_id = (select auth.uid()));
create policy update_own_progress on public.dsalgolab_progress
  for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

-- Clients submit only study data. Postgres owns the version and timestamp.
create function public.dsalgolab_bump_revision()
returns trigger language plpgsql security invoker set search_path = '' as $$
begin
  new.revision := old.revision + 1;
  new.updated_at := statement_timestamp();
  return new;
end;
$$;

revoke execute on function public.dsalgolab_bump_revision() from public, anon, authenticated;
create trigger dsalgolab_version_on_write
  before update on public.dsalgolab_progress
  for each row execute function public.dsalgolab_bump_revision();
