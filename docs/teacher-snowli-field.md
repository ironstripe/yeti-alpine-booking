# Teacher Snowli website field

## Installed / deployed (2026-11-01, verified 10:54 UTC)

Base: `bde60558ec7a97fb0f67b399c0fc4c8958b58f56`.
Implemented/deployed code checkpoint: `8d0514ce6dfedcd80e1315ac6bb56b177fbae2c7` (before this verification document / test migration-read cleanup).

- Installed `drizzle/migrations/0034_teacher_snowli_fact.sql` through the supported migration tool; SHA-256 `29ce7e3f2bab2b14d106600a39e0a69da04b07080a35f89f050798293b1ea202`.
- Ledger 37 → 38 entries; nullable text, maximum 120, no backfill. Only column-specific authenticated SELECT added, no table/schema-wide grant, no write grant or role/RLS expansion.
- Deployed **only** `instructor-website-publish` and `get-public-instructors` after installing the column.
- Final deployment source SHA-256 (tool includes files/settings): publication `042b076250d9d4d52ef8d1c1de659300885672442dff5a8e40fccb16e62dce59`; public feed `73147c39e06dae83d92379766159591e3424d4cf7b5aabf8291e2fbde89dc743`.
- Harmless hosted invalid-auth checks: both endpoints returned 401. Successful hosted publication/public-feed calls were deliberately not exercised; no live profile publication or messages.
- Frontend **not published**, Onepager untouched. Refreshed Core preview contains the field; published Core requires owner publication.

## Edit location / contract

Instructor detail → **Websiteprofil**, immediately below **Kurzbeschreibung**:
**Was ich mache, wenn Snowli nicht hinschaut …**. Optional textarea with 120-character limit/counter; confirmation includes the entered text and public disclosure. Save uses the existing staff publication action; reopen reads saved text separately alongside website title.

`website_snowli_fact` is the sole stored source. Server validates type, trims, rejects >120; omitted property preserves, explicit null/blank clears. Hide changes only visibility and retains saved content. Existing active-profile, teaser, staff role and photo/consent rules are unchanged.

Public envelope remains `{ success: true, team: [...] }`. Only existing active/show_on_website/nonempty-teaser/name-eligible entries may include `snowli_fact: string` ≤120; blank/null is omitted. No IDs, raw column names, HR or invented text added.

## Focused verification

- `bun test tests/teacherSnowliField.test.ts`: 5/5, 32 assertions; exact tracked additive SQL on a synthetic local PostgreSQL fixture, **actual handler source** with only auth/transport/image dependencies replaced. Save/reload/trim/120 boundary, invalid types/121 no writes, old-client omission, null/blank clear, unauthorized/inactive rejection, hiding preservation and actual feed gating/allowlist tested.
- Real `WebsiteProfileDialog` mounted with fake reads/function calls: desktop 1280×1800 and mobile 390×844; input limit, confirmation content, save, reopen, clear, hide request omits field all passed. Screenshots in `/tmp/browser/snowli/`; no managed user session or real publication. Initial harness issues (module paths, functions getter, animation timing) were fixture-only; no production change made for them. An initial invalid-auth synthetic request returned non-success and did not write.
- `deno check --node-modules-dir=none` for both changed endpoints passed; automatic preview build **OK** at 10:50:46 UTC (after shared helper was made compatible with frontend's JS target).
- 100 live instructors, **all new values NULL**. Existing-column digest before/after: `88d2590061ad0336644b7650106ebb8a` (new column excluded).
- Entire row digests/counts unchanged: tickets 1438 / `3c969d3525de356c416e6b521ce1d4b4`; invoices 19 / `461dbe18c18b2c063ba371fcf5d6ce5f`; payments 11 / `207b71738d923ddd879fc524fda96381`.

## Exact changed files

- `src/components/instructors/WebsiteProfileDialog.tsx`
- `src/lib/website-profile.ts`
- `supabase/functions/_shared/websiteSnowliFact.ts`
- `supabase/functions/instructor-website-publish/index.ts`
- `supabase/functions/get-public-instructors/index.ts`
- `tests/teacherSnowliField.test.ts`
- `drizzle/migrations/0034_teacher_snowli_fact.sql`
- Tool-generated `drizzle/migrations/meta/_journal.json`, `0034_snapshot.json`, `src/integrations/supabase/types.ts`
- `AGENTS.md`, this document; approved label/limit/visibility requirement recorded in project memory.

No business/pricing/hotel/history changes. Rollback, if needed: revert the two endpoints and frontend field, leaving the additive nullable column in place; never clear existing content or drop the column.