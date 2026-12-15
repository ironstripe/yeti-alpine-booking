// Access rules for booking_requests and the two 26/27 course-source tables
// (supabase/pending/security_booking_requests_bc_sources_rls.sql + rollback).
// Disposable local PostgreSQL only, synthetic rows; never reads project PG environment.
//   bun tests/securityAccessRls.integration.mjs
import postgres from 'postgres';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const conn = { host: '/tmp', port: 55432, username: 'postgres', ssl: false, onnotice: () => {}, max: 1 };
const name = `sec_rls_${Date.now()}`;
const admin = postgres({ ...conn, database: 'postgres' });
let db; let pass = 0; let fail = 0;
const id = (n) => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
const O = id(4), T = id(5), A = id(6), SA = id(7), NONE = id(8);
const BR = 'public.booking_requests', PS = 'public.bc_2627_course_period_sources', PV = 'public.bc_2627_course_product_variants';
const psql = (file) => { const r = spawnSync('psql', ['-h', '/tmp', '-p', '55432', '-U', 'postgres', '-d', name, '-q', '-v', 'ON_ERROR_STOP=1', '-1', '-f', fileURLToPath(new URL('../' + file, import.meta.url))], { encoding: 'utf8' }); assert.equal(r.status, 0, r.stderr); };
const run = async (label, fn) => { try { await fn(); console.log('PASS', label); pass++; } catch (e) { console.log('FAIL', label, e.message); fail++; } };
// Runs fn as a database role (and optional signed-in user), always rolled back.
const as = async (role, uid, fn) => { let out; await db.begin(async (tx) => { await tx.unsafe(`SET LOCAL ROLE ${role}`); if (uid) await tx`SELECT set_config('request.jwt.claim.sub', ${uid}, true)`; out = await fn(tx); throw Object.assign(new Error('rb'), { rb: true }); }).catch((e) => { if (!e.rb) throw e; }); return out; };
const count = (table) => (tx) => tx.unsafe(`SELECT count(*)::int n FROM ${table}`).then((r) => r[0].n);
const insertRequest = (tx, n) => tx`INSERT INTO booking_requests(request_number, magic_token, type, sport_type, requested_date, requested_time_slot, participant_count, customer_data, participants_data)
  VALUES (${'ANF-TEMP-' + n}, ${String(n).padStart(64, 'a')}, 'private', 'ski', '2027-01-10', 'morning', 1, '{"lastName":"Synthetic"}'::jsonb, '[]'::jsonb)`;
const meta = async () => (await db.unsafe(`SELECT
  (SELECT relrowsecurity FROM pg_class WHERE oid='${PS}'::regclass) ps_rls, (SELECT relrowsecurity FROM pg_class WHERE oid='${PV}'::regclass) pv_rls,
  has_table_privilege('anon','${BR}','SELECT') anon_read, has_table_privilege('anon','${BR}','INSERT') anon_insert,
  has_table_privilege('authenticated','${PS}','SELECT') ps_auth, has_table_privilege('authenticated','${PV}','UPDATE') pv_auth,
  has_table_privilege('anon','${PS}','SELECT') ps_anon, has_table_privilege('service_role','${PS}','SELECT') ps_service, has_table_privilege('service_role','${PV}','INSERT') pv_service,
  (SELECT array_agg(policyname || '|' || cmd || '|' || roles::text ORDER BY policyname) FROM pg_policies WHERE schemaname='public' AND tablename='booking_requests') br_policies,
  (SELECT count(*)::int FROM pg_policies WHERE schemaname='public' AND tablename LIKE 'bc_2627_course_p%') bc_policies`))[0];
try {
  await admin.unsafe(`CREATE DATABASE ${name} TEMPLATE template0 ENCODING 'UTF8' LC_COLLATE 'C' LC_CTYPE 'C'`); db = postgres({ ...conn, database: name });
  psql('tests/sql/baseline_prelude.sql'); psql('tests/sql/production_schema_baseline.sql');
  // The baseline carries no ACLs: reproduce the live pre-change grants read on 2026-12-15.
  await db.unsafe(`ALTER ROLE service_role BYPASSRLS; GRANT USAGE ON SCHEMA public, auth TO anon, authenticated, service_role;
    GRANT ALL ON ${BR}, ${PS}, ${PV} TO authenticated, service_role; GRANT SELECT, INSERT ON ${BR} TO anon;
    GRANT SELECT ON public.user_roles TO authenticated; GRANT EXECUTE ON FUNCTION public.is_staff(uuid) TO authenticated`);
  await db`INSERT INTO auth.users(id) VALUES(${O}),(${T}),(${A}),(${SA}),(${NONE})`;
  await db`INSERT INTO user_roles(user_id,role) VALUES(${O},'office'),(${T},'teacher'),(${A},'admin'),(${SA},'super_admin')`;
  await insertRequest(db, 1); await insertRequest(db, 2);
  const before = await meta();
  await run('pre-state reproduces the findings', async () => {
    assert.deepEqual([before.ps_rls, before.pv_rls, before.anon_read, before.ps_auth, before.pv_auth], [false, false, true, true, true]);
    assert.equal(await as('anon', null, count(BR)), 2); assert.equal(await as('authenticated', T, count(BR)), 2);
  });
  const rows = async () => (await db.unsafe(`SELECT (SELECT md5(coalesce(string_agg(to_jsonb(t)::text,'' ORDER BY id),'')) FROM ${BR} t) br, (SELECT count(*)::int FROM ${PS}) ps, (SELECT count(*)::int FROM ${PV}) pv`))[0];
  const rowsBefore = await rows();
  await run('migration applies twice and changes no row', async () => { psql('supabase/pending/security_booking_requests_bc_sources_rls.sql'); psql('supabase/pending/security_booking_requests_bc_sources_rls.sql'); assert.deepEqual(await rows(), rowsBefore); });
  await run('anonymous visitors cannot list or read booking requests', async () => { await assert.rejects(as('anon', null, count(BR)), /permission denied/); });
  await run('signed-in teacher and role-less account see no booking request', async () => { for (const u of [T, NONE]) assert.equal(await as('authenticated', u, count(BR)), 0); });
  await run('office, admin and super_admin read booking requests', async () => { for (const u of [O, A, SA]) assert.equal(await as('authenticated', u, count(BR)), 2); });
  await run('non-staff update by filter touches no row', async () => { assert.equal(await as('authenticated', T, (tx) => tx`UPDATE booking_requests SET status='rejected' WHERE magic_token LIKE 'a%' RETURNING id`.then((r) => r.length)), 0); });
  await run('server-side flow (service_role) still inserts, numbers and reads one request by token', async () => {
    const r = await as('service_role', null, async (tx) => { await insertRequest(tx, 3); return tx`SELECT request_number FROM booking_requests WHERE magic_token = ${'3'.padStart(64, 'a')}`; });
    assert.equal(r.length, 1); assert.match(r[0].request_number, /^ANF-\d{4}-\d{5}$/);
  });
  await run('direct anonymous insert now fails closed (numbering trigger needs a read)', async () => { await assert.rejects(as('anon', null, (tx) => insertRequest(tx, 4)), /permission denied/); });
  await run('course-source tables: anon and every signed-in role denied, staff included', async () => {
    for (const t of [PS, PV]) { await assert.rejects(as('anon', null, count(t)), /permission denied/); for (const u of [T, O, A, SA]) await assert.rejects(as('authenticated', u, count(t)), /permission denied/); }
    await assert.rejects(as('authenticated', A, (tx) => tx.unsafe(`UPDATE ${PV} SET eligible_day_counts = eligible_day_counts`)), /permission denied/);
  });
  await run('course-source tables: service_role still reads', async () => { for (const t of [PS, PV]) assert.equal(await as('service_role', null, count(t)), 0); });
  await run('metadata after migration', async () => {
    const m = await meta();
    assert.deepEqual({ ...m, br_policies: undefined }, { ps_rls: true, pv_rls: true, anon_read: false, anon_insert: true, ps_auth: false, pv_auth: false, ps_anon: false, ps_service: true, pv_service: true, br_policies: undefined, bc_policies: 0 });
    assert.deepEqual(m.br_policies, ['Anyone can create booking requests|INSERT|{public}', 'Authenticated users can update booking requests|UPDATE|{public}', 'Staff can view booking requests|SELECT|{authenticated}']);
  });
  await run('rollback restores the exact previous metadata and no row changes', async () => { psql('supabase/rollback/security_booking_requests_bc_sources_rls_rollback.sql'); assert.deepEqual(await meta(), before); assert.deepEqual(await rows(), rowsBefore); });
} finally {
  if (db) await db.end(); await admin.unsafe(`DROP DATABASE IF EXISTS ${name} WITH (FORCE)`); await admin.end();
}
console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
