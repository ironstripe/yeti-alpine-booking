// Write rules for booking_requests (supabase/pending/security_booking_requests_write_rls.sql + rollback),
// applied on top of the 0035 state. Disposable local PostgreSQL only, synthetic rows.
//   bun tests/securityBookingRequestWrites.integration.mjs
import postgres from 'postgres';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const conn = { host: '/tmp', port: 55432, username: 'postgres', ssl: false, onnotice: () => {}, max: 1 };
const name = `sec_brw_${Date.now()}`;
const admin = postgres({ ...conn, database: 'postgres' });
let db; let pass = 0; let fail = 0;
const id = (n) => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
const O = id(4), T = id(5), A = id(6), SA = id(7), NONE = id(8);
const BR = 'public.booking_requests';
const MIG = 'supabase/pending/security_booking_requests_write_rls.sql';
const psql = (file) => { const r = spawnSync('psql', ['-h', '/tmp', '-p', '55432', '-U', 'postgres', '-d', name, '-q', '-v', 'ON_ERROR_STOP=1', '-1', '-f', fileURLToPath(new URL('../' + file, import.meta.url))], { encoding: 'utf8' }); assert.equal(r.status, 0, r.stderr); };
const run = async (label, fn) => { try { await fn(); console.log('PASS', label); pass++; } catch (e) { console.log('FAIL', label, e.message); fail++; } };
const as = async (role, uid, fn) => { let out; await db.begin(async (tx) => { await tx.unsafe(`SET LOCAL ROLE ${role}`); if (uid) { await tx`SELECT set_config('request.jwt.claim.sub', ${uid}, true)`; await tx`SELECT set_config('request.jwt.claim.role', ${role}, true)`; } out = await fn(tx); throw Object.assign(new Error('rb'), { rb: true }); }).catch((e) => { if (!e.rb) throw e; }); return out; };
const insertRequest = (tx, n) => tx`INSERT INTO booking_requests(request_number, magic_token, type, sport_type, requested_date, requested_time_slot, participant_count, customer_data, participants_data)
  VALUES (${'ANF-TEMP-' + n}, ${String(n).padStart(64, 'a')}, 'private', 'ski', '2027-01-10', 'morning', 1, '{"lastName":"Synthetic"}'::jsonb, '[]'::jsonb)`;
const update = (tx) => tx`UPDATE booking_requests SET status = status WHERE magic_token LIKE 'a%' RETURNING id`.then((r) => r.length);
const count = (tx) => tx`SELECT count(*)::int n FROM booking_requests`.then((r) => r[0].n);
const meta = async () => (await db.unsafe(`SELECT
  (SELECT array_agg(p || ':' || r || '=' || has_table_privilege(r, '${BR}', p) ORDER BY r, p) FROM unnest(array['anon','authenticated','service_role']) r, unnest(array['SELECT','INSERT','UPDATE','DELETE']) p) grants,
  (SELECT array_agg(policyname || '|' || cmd || '|' || roles::text || '|' || coalesce(qual,'') || '|' || coalesce(with_check,'') ORDER BY policyname) FROM pg_policies WHERE schemaname='public' AND tablename='booking_requests') policies,
  (SELECT relrowsecurity FROM pg_class WHERE oid='${BR}'::regclass) rls`))[0];
const rows = async () => (await db.unsafe(`SELECT md5(coalesce(string_agg(to_jsonb(t)::text,'' ORDER BY id),'')) h FROM ${BR} t`))[0].h;
try {
  await admin.unsafe(`CREATE DATABASE ${name} TEMPLATE template0 ENCODING 'UTF8' LC_COLLATE 'C' LC_CTYPE 'C'`); db = postgres({ ...conn, database: name });
  psql('tests/sql/baseline_prelude.sql'); psql('tests/sql/production_schema_baseline.sql');
  // The baseline carries no ACLs: reproduce the live grants before 0035, then apply 0035 itself.
  await db.unsafe(`ALTER ROLE service_role BYPASSRLS; GRANT USAGE ON SCHEMA public, auth TO anon, authenticated, service_role;
    GRANT ALL ON ${BR}, public.bc_2627_course_period_sources, public.bc_2627_course_product_variants TO authenticated, service_role; GRANT SELECT, INSERT ON ${BR} TO anon;
    GRANT SELECT ON public.user_roles TO authenticated; GRANT EXECUTE ON FUNCTION public.is_staff(uuid) TO authenticated`);
  psql('supabase/pending/security_booking_requests_bc_sources_rls.sql');
  await db`INSERT INTO auth.users(id) VALUES(${O}),(${T}),(${A}),(${SA}),(${NONE})`;
  await db`INSERT INTO user_roles(user_id,role) VALUES(${O},'office'),(${T},'teacher'),(${A},'admin'),(${SA},'super_admin')`;
  await insertRequest(db, 1); await insertRequest(db, 2);
  const before = await meta(); const rowsBefore = await rows();
  await run('pre-state (0035) matches the live metadata read on 2026-12-15', async () => {
    assert.deepEqual(before.policies.map((p) => p.split('|').slice(0, 3).join('|')), ['Anyone can create booking requests|INSERT|{public}', 'Authenticated users can update booking requests|UPDATE|{public}', 'Staff can view booking requests|SELECT|{authenticated}']);
    assert.ok(before.grants.includes('INSERT:anon=true') && before.grants.includes('SELECT:anon=false'));
  });
  await run('migration applies twice and changes no row', async () => { psql(MIG); psql(MIG); assert.equal(await rows(), rowsBefore); });
  await run('anonymous visitors cannot insert, read or update', async () => {
    await assert.rejects(as('anon', null, (tx) => insertRequest(tx, 4)), /permission denied/);
    await assert.rejects(as('anon', null, count), /permission denied/); await assert.rejects(as('anon', null, update), /permission denied/);
  });
  await run('no signed-in account inserts directly, staff included', async () => { for (const u of [T, NONE, O, A, SA]) await assert.rejects(as('authenticated', u, (tx) => insertRequest(tx, 5)), /permission denied|row-level security/); });
  await run('teacher and role-less account update no row', async () => { for (const u of [T, NONE]) assert.equal(await as('authenticated', u, update), 0); });
  await run('office, admin and super_admin still read and update', async () => { for (const u of [O, A, SA]) { assert.equal(await as('authenticated', u, count), 2); assert.equal(await as('authenticated', u, update), 2); } });
  await run('server-side flow (service_role) still inserts, numbers, updates and reads one request by token', async () => {
    const r = await as('service_role', null, async (tx) => { await insertRequest(tx, 3); await tx`UPDATE booking_requests SET acknowledgement_sent_at = NULL WHERE magic_token = ${'3'.padStart(64, 'a')}`; return tx`SELECT request_number FROM booking_requests WHERE magic_token = ${'3'.padStart(64, 'a')}`; });
    assert.equal(r.length, 1); assert.match(r[0].request_number, /^ANF-\d{4}-\d{5}$/);
  });
  await run('metadata after migration', async () => {
    const m = await meta();
    assert.deepEqual(m.policies.map((p) => p.split('|').slice(0, 3).join('|')), ['Staff can update booking requests|UPDATE|{authenticated}', 'Staff can view booking requests|SELECT|{authenticated}']);
    assert.deepEqual(m.grants, ['DELETE:anon=false', 'INSERT:anon=false', 'SELECT:anon=false', 'UPDATE:anon=false', 'DELETE:authenticated=true', 'INSERT:authenticated=false', 'SELECT:authenticated=true', 'UPDATE:authenticated=true', 'DELETE:service_role=true', 'INSERT:service_role=true', 'SELECT:service_role=true', 'UPDATE:service_role=true']);
    assert.equal(m.rls, true);
  });
  await run('rollback restores exactly the 0035 state (staff-only reads stay) and no row changes', async () => {
    psql('supabase/rollback/security_booking_requests_write_rls_rollback.sql'); assert.deepEqual(await meta(), before); assert.equal(await rows(), rowsBefore);
    await assert.rejects(as('anon', null, count), /permission denied/); assert.equal(await as('authenticated', T, count), 0);
  });
} finally {
  if (db) await db.end(); await admin.unsafe(`DROP DATABASE IF EXISTS ${name} WITH (FORCE)`); await admin.end();
}
console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
