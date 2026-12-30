import { strict as assert } from 'node:assert'
import { readdir, readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { PGlite } from '@electric-sql/pglite'

const owner = {
  sub: '502accd5-6c08-4193-9a3a-400575de5120',
  email: 'owner@example.invalid',
  session_id: '89a95da4-ead3-459e-9a14-637e2e538a97',
}
const learner = {
  sub: 'ae27799a-8fd9-4937-9ca2-c0f032c5a705',
  email: 'learner@example.invalid',
  session_id: '69eeff49-31ac-40db-9c64-cf055d4d05f2',
}

test('DSAlgo Lab admin access requires a verified account, live session and private grant', async t => {
  const db = new PGlite()
  t.after(() => db.close())
  await db.exec(`
    create role anon nologin nobypassrls;
    create role authenticated nologin nobypassrls;
    create schema auth;
    grant usage on schema auth to anon, authenticated;
    create table auth.users (
      id uuid primary key, email text, email_confirmed_at timestamptz,
      deleted_at timestamptz, is_anonymous boolean default false, banned_until timestamptz
    );
    create table auth.sessions (
      id uuid primary key, user_id uuid references auth.users, not_after timestamptz
    );
    create function auth.jwt() returns jsonb language sql stable as $$
      select current_setting('request.jwt.claims', true)::jsonb
    $$;
    create function auth.uid() returns uuid language sql stable as $$
      select (auth.jwt() ->> 'sub')::uuid
    $$;
    alter default privileges in schema public grant execute on functions to anon, authenticated;
  `)
  const migrations = new URL('../supabase/migrations/', import.meta.url)
  const files = await readdir(migrations)
  for (const name of ['dsalgolab_learning_progress', 'dsalgolab_admin_access']) {
    const matches = files.filter(file => file.endsWith(`_${name}.sql`))
    assert.equal(matches.length, 1, `Expected one migration for ${name}`)
    await db.exec(await readFile(new URL(matches[0], migrations), 'utf8'))
  }
  for (const rpc of ['public.dsalgolab_is_admin()', 'public.dsalgolab_course_activity()']) {
    const result = await db.query('select prosecdef from pg_proc where oid = $1::regprocedure', [rpc])
    assert.deepEqual(result.rows, [{ prosecdef: false }], `${rpc} must use invoker rights`)
  }
  for (const user of [owner, learner]) {
    await db.query('insert into auth.users (id, email, email_confirmed_at) values ($1, $2, now())', [user.sub, user.email])
    await db.query('insert into auth.sessions (id, user_id) values ($1, $2)', [user.session_id, user.sub])
  }
  await db.query('insert into dsalgolab_private.admin_grants (email) values ($1)', [owner.email])
  await db.query(`
    insert into public.dsalgolab_progress (user_id, updated_at)
    values ($1, now() - interval '8 days'), ($2, now() - interval '6 days')
  `, [owner.sub, learner.sub])

  async function signIn(claims) {
    await db.exec(claims ? 'set role authenticated' : 'set role anon')
    await db.query("select set_config('request.jwt.claims', $1, false)", [JSON.stringify(claims ?? {})])
  }
  const check = () => db.query('select public.dsalgolab_is_admin() as admin')
  const activity = () => db.query('select public.dsalgolab_course_activity() as counts')
  async function expectAdmin(claims, expected, message) {
    await signIn(claims)
    assert.deepEqual((await check()).rows, [{ admin: expected }], message)
    if (expected) {
      assert.deepEqual((await activity()).rows, [{ counts: { synced: 2, recent: 1 } }])
    } else {
      await assert.rejects(activity(), { code: '42501' }, message)
    }
  }

  for (const claims of [null, learner, owner]) {
    await signIn(claims)
    if (!claims) {
      await assert.rejects(check(), { code: '42501' })
      await assert.rejects(activity(), { code: '42501' })
    }
    for (const sql of [
      'select * from dsalgolab_private.admin_grants',
      "insert into dsalgolab_private.admin_grants (email) values ('other@example.invalid')",
      "update dsalgolab_private.admin_grants set email = 'other@example.invalid'",
      'delete from dsalgolab_private.admin_grants',
    ]) await assert.rejects(db.query(sql), { code: '42501' })
  }

  await expectAdmin(owner, true)
  assert.deepEqual((await db.query('select user_id from public.dsalgolab_progress')).rows, [{ user_id: owner.sub }])
  await expectAdmin(learner, false)
  await expectAdmin({ ...learner, user_metadata: { email: owner.email, role: 'admin', is_admin: true } }, false)
  await expectAdmin({ ...learner, email: owner.email }, false)
  await expectAdmin({ ...owner, sub: undefined }, false)
  await expectAdmin({ ...owner, email: learner.email }, false)
  await expectAdmin({ ...owner, email: undefined }, false)
  await expectAdmin({ ...owner, session_id: undefined }, false)
  await expectAdmin({ ...owner, session_id: learner.session_id }, false)
  await expectAdmin({ ...owner, client_id: 'third-party' }, false)

  // Reuse the same claims after each server-side change. No token refresh is needed.
  await db.exec('reset role')
  for (const sql of [
    'update auth.users set email_confirmed_at = null where id = $1',
    'update auth.users set deleted_at = now() where id = $1',
    'update auth.users set is_anonymous = true where id = $1',
    "update auth.users set banned_until = now() + interval '1 hour' where id = $1",
    "update auth.sessions set not_after = now() - interval '1 hour' where user_id = $1",
    'delete from auth.sessions where user_id = $1',
    'delete from dsalgolab_private.admin_grants where email = (select email from auth.users where id = $1)',
  ]) {
    await db.exec('begin')
    await db.query(sql, [owner.sub])
    await expectAdmin(owner, false, sql)
    await db.exec('rollback')
  }
  await expectAdmin(owner, true)
})
