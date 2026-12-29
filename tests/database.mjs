import { strict as assert } from 'node:assert'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { PGlite } from '@electric-sql/pglite'

const migration = new URL('../supabase/migrations/20261229162030_dsalgolab_learning_progress.sql', import.meta.url)
const alice = '36bc8f83-5ec2-4ee7-a46b-1b61faeadcbe'
const bob = '70bb8b44-a708-4bc5-ab3c-6656e97a450d'

test('Supabase progress migration enforces isolation and optimistic updates in Postgres', async t => {
  const db = new PGlite()
  t.after(() => db.close())

  // Supply only the Supabase roles and Auth primitives the migration depends on.
  // Exercise policies with restricted roles, including when the project has
  // permissive default grants for new public tables.
  await db.exec(`
    create role anon nologin nobypassrls;
    create role authenticated nologin nobypassrls;
    create role auth_manager nologin nobypassrls;
    create schema auth;
    create table auth.users (id uuid primary key);
    grant usage on schema auth to anon, authenticated, auth_manager;
    grant select, delete on auth.users to auth_manager;
    create function auth.uid() returns uuid language sql stable as $$
      select (current_setting('request.jwt.claims', true)::jsonb ->> 'sub')::uuid
    $$;
    alter default privileges in schema public grant all on tables to anon, authenticated;
  `)
  await db.query('insert into auth.users values ($1), ($2)', [alice, bob])
  await db.exec(await readFile(migration, 'utf8'))

  async function signIn(id) {
    await db.exec(id ? 'set role authenticated' : 'set role anon')
    await db.query("select set_config('request.jwt.claims', $1, false)", [JSON.stringify({ sub: id })])
    const { rows } = await db.query('select current_user as role, auth.uid() as id')
    assert.deepEqual(rows, [{ role: id ? 'authenticated' : 'anon', id: id ?? null }])
  }
  const read = () => db.query('select user_id, payload, revision from public.dsalgolab_progress')
  const insert = id => db.query(`
    insert into public.dsalgolab_progress (user_id, payload)
    values ($1, '{"done":["arrays"]}') returning revision
  `, [id])
  const update = (id, revision, data) => db.query(`
    update public.dsalgolab_progress set payload = $1
    where user_id = $2 and revision = $3 returning revision
  `, [JSON.stringify(data), id, revision])

  await signIn()
  await assert.rejects(read(), { code: '42501' })
  await assert.rejects(insert(alice), { code: '42501' })
  await assert.rejects(update(alice, 1, {}), { code: '42501' })

  await signIn(alice)
  await assert.rejects(insert(bob), { code: '42501' })
  assert.deepEqual((await insert(alice)).rows, [{ revision: 1 }])
  await assert.rejects(insert(alice), { code: '23505' })
  for (const column of ['revision', 'user_id', 'updated_at']) {
    await assert.rejects(db.query(`update public.dsalgolab_progress set ${column} = default`), { code: '42501' })
  }
  await assert.rejects(db.query('delete from public.dsalgolab_progress'), { code: '42501' })
  await assert.rejects(update(alice, 1, []), { code: '23514' })
  await assert.rejects(update(alice, 1, { padding: 'x'.repeat(262144) }), { code: '23514' })
  const latest = { done: ['arrays', 'stacks'] }
  assert.deepEqual((await update(alice, 1, latest)).rows, [{ revision: 2 }])
  assert.deepEqual((await update(alice, 1, {})).rows, [])

  await signIn(bob)
  assert.deepEqual((await read()).rows, [])
  await db.query(`insert into public.dsalgolab_progress (payload) values ('{}')`)
  assert.deepEqual((await read()).rows, [{ user_id: bob, payload: {}, revision: 1 }])
  assert.deepEqual((await update(alice, 2, {})).rows, [])

  await signIn(alice)
  assert.deepEqual((await read()).rows, [{ user_id: alice, payload: latest, revision: 2 }])

  // Deleting the Auth identity cleans up only that learner's record.
  await db.exec('set role auth_manager')
  await db.query('delete from auth.users where id = $1', [alice])
  await signIn(alice)
  assert.deepEqual((await read()).rows, [])
  await signIn(bob)
  assert.deepEqual((await read()).rows, [{ user_id: bob, payload: {}, revision: 1 }])
})
