import { afterAll, expect, test } from "bun:test";
import { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";
import { snowliFactPatch, publicSnowliFact } from "../supabase/functions/_shared/websiteSnowliFact";
import { publicInstructorTitle } from "../supabase/functions/_shared/publicInstructorTitle";
import { publicPortraitUrl } from "../supabase/functions/_shared/publicPortraitUrl";
import { placeholderPortraitUrl } from "../supabase/functions/_shared/placeholderPortrait";
import { publicLanguages, publicExpertiseByInstructor } from "../supabase/functions/_shared/publicInstructorDetails";

const db = new PGlite();
const id = "11111111-1111-4111-8111-111111111111";
const sql = `ALTER TABLE public.instructors ADD COLUMN website_snowli_fact text;
ALTER TABLE public.instructors ADD CONSTRAINT instructors_website_snowli_fact_length CHECK (website_snowli_fact IS NULL OR char_length(website_snowli_fact) <= 120);
GRANT SELECT (website_snowli_fact) ON public.instructors TO authenticated;
COMMENT ON COLUMN public.instructors.website_snowli_fact IS 'Optional public website fact; staff publication only, omission preserves, hiding retains. No backfill.';`;
await db.exec(`CREATE ROLE authenticated; CREATE TABLE instructors(id uuid PRIMARY KEY, status text, show_on_website boolean, website_teaser text, first_name text, last_name text, avatar_url text, website_role_title text); INSERT INTO instructors VALUES ('${id}', 'active', false, 'Bestehender Teaser', 'Test', 'Person', null, null);`);
await db.exec(sql);
afterAll(() => db.close());

// Execute the actual handlers, replacing only external transport/auth/image dependencies.
function handler(name: string, deps: Record<string, unknown>) {
  let serve: ((req: Request) => Promise<Response>) | undefined;
  const source = readFileSync(`supabase/functions/${name}/index.ts`, "utf8").replace(/^import .*;\n/gm, "");
  const js = new Bun.Transpiler({ loader: "ts" }).transformSync(source);
  const Deno = { env: { get: () => "synthetic-local-only" }, serve: (fn: typeof serve) => { serve = fn; } };
  new Function("Deno", ...Object.keys(deps), js)(Deno, ...Object.values(deps));
  if (!serve) throw new Error("handler not registered");
  return serve;
}
function from(table: string) {
  let filters: [string, unknown][] = [], update: Record<string, unknown> | undefined;
  const run = async () => {
    if (table !== "instructors") return { data: [], error: null };
    const where = filters.map(([k], i) => `${k}=$${i + 1}`).join(" AND ");
    const values = filters.map(([, v]) => v);
    if (update) {
      const entries = Object.entries(update);
      await db.query(`UPDATE instructors SET ${entries.map(([k], i) => `${k}=$${values.length + i + 1}`).join(",")} WHERE ${where}`, [...values, ...entries.map(([, v]) => v)]);
    }
    const result = await db.query(`SELECT * FROM instructors${where ? ` WHERE ${where}` : ""}`, values);
    return { data: result.rows, error: null };
  };
  const q = {
    select: (_?: string) => q, eq: (k: string, v: unknown) => { filters.push([k, v]); return q; },
    update: (v: Record<string, unknown>) => { update = v; return q; }, order: () => q, in: () => q, range: () => q,
    maybeSingle: async () => { const r = await run(); return { ...r, data: r.data[0] ?? null }; },
    then: (resolve: (r: unknown) => unknown, reject: (e: unknown) => unknown) => run().then(resolve, reject),
  };
  return q;
}
let staff = true;
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });
const publish = handler("instructor-website-publish", {
  createClient: () => ({ from }), requireRole: async () => staff ? { userId: "synthetic" } : json({ error: "forbidden" }, 403),
  makeRendition: () => { throw new Error("No photo calls permitted"); }, isAllowedPrivatePublishPath: () => false, snowliFactPatch,
});
const feed = handler("get-public-instructors", { createClient: () => ({ from }), corsHeaders: {}, checkApiKey: () => null, json,
  publicInstructorTitle, publicPortraitUrl, placeholderPortraitUrl, publicLanguages, publicExpertiseByInstructor, publicSnowliFact });
const save = (extra: Record<string, unknown> = {}) => publish(new Request("http://local.test", { method: "POST", body: JSON.stringify({ instructor_id: id, show_on_website: true, website_teaser: "Bestehender Teaser", ...extra }) }));
const row = async () => (await db.query("SELECT * FROM instructors")).rows[0];
const team = async () => (await (await feed(new Request("http://local.test"))).json()).team;

test("nullable additive column has no backfill and enforces 120 maximum", async () => {
  expect((await row()).website_snowli_fact).toBeNull();
  await expect(db.query("UPDATE instructors SET website_snowli_fact=$1", ["x".repeat(121)])).rejects.toThrow();
});
test("real staff handler trims, saves/reloads, allows 120 and old client preserves", async () => {
  expect((await save({ website_snowli_fact: "  Draussen unterwegs  " })).status).toBe(200);
  expect((await row()).website_snowli_fact).toBe("Draussen unterwegs");
  expect((await row()).website_teaser).toBe("Bestehender Teaser");
  expect((await save()).status).toBe(200);
  expect((await row()).website_snowli_fact).toBe("Draussen unterwegs");
  expect((await save({ website_snowli_fact: "x".repeat(120) })).status).toBe(200);
});
test("type/max validation rejects without writes; null and blank clear", async () => {
  for (const value of [false, 123, {}, [], "x".repeat(121)]) {
    const before = await row();
    expect((await save({ website_snowli_fact: value })).status).toBe(422);
    expect(await row()).toEqual(before);
  }
  for (const value of [null, "   "]) {
    await save({ website_snowli_fact: "Bergluft" });
    await save({ website_snowli_fact: value });
    expect((await row()).website_snowli_fact).toBeNull();
  }
});
test("existing staff authority required; hiding preserves stored fact", async () => {
  staff = false;
  const before = await row();
  expect((await save({ website_snowli_fact: "Nicht erlaubt" })).status).toBe(403);
  expect(await row()).toEqual(before);
  staff = true;
  await save({ website_snowli_fact: "Bergluft" });
  expect((await save({ show_on_website: false, website_snowli_fact: null })).status).toBe(200);
  expect((await row()).website_snowli_fact).toBe("Bergluft");
  expect(await team()).toEqual([]);
});
test("actual feed gates active/show/teaser; optional fact only, no IDs/HR", async () => {
  await save();
  expect((await team())[0].snowli_fact).toBe("Bergluft");
  expect((await team())[0]).not.toHaveProperty("id");
  expect((await team())[0]).not.toHaveProperty("website_snowli_fact");
  await db.exec("UPDATE instructors SET status='inactive'");
  expect(await team()).toEqual([]);
  expect((await save()).status).toBe(409);
  await db.exec("UPDATE instructors SET status='active', website_teaser='  '");
  expect(await team()).toEqual([]);
  await save({ website_snowli_fact: null });
  expect((await team())[0]).not.toHaveProperty("snowli_fact");
});