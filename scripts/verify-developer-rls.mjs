#!/usr/bin/env node
// Proves the database half of the developer portal replacement on a real
// PostgreSQL server, using the repository's own migration files unchanged.
//
// It starts a throwaway Postgres, recreates the pieces of Supabase the
// migrations rely on (the auth schema, auth.uid(), the anon / authenticated /
// service_role roles, and the default table grants Supabase hands out), applies
// every migration in supabase/migrations in filename order, seeds two
// developers with one lead each, and then asks the database the questions the
// portal cares about - as developer A, as developer B, and as anon.
//
// Everything it prints is the database's own answer: a row count, or the exact
// error text it raised. Nothing here is simulated at the application layer.
//
// Usage:
//   npm i -D embedded-postgres    # once; it ships its own Postgres binaries
//   node scripts/verify-developer-rls.mjs
// Exit 0 means every expectation held.

import { readdir, readFile, rm } from "node:fs/promises";
import { join } from "node:path";
import EmbeddedPostgres from "embedded-postgres";

const DATA_DIR = "/tmp/atlas-rls-pgdata";
const PORT = 55432;

const failures = [];

function log(line = "") {
  process.stdout.write(`${line}\n`);
}

function record(ok, label, detail) {
  log(`${ok ? "PASS" : "FAIL"}  ${label}`);
  if (detail) log(`      ${String(detail).split("\n").slice(0, 6).join("\n      ")}`);
  if (!ok) failures.push(label);
}

// The Supabase environment the migrations expect, minus the parts we cannot
// import (PostgREST, GoTrue). auth.uid() reads the claim PostgREST would set.
const SUPABASE_SHIM = `
CREATE ROLE anon NOLOGIN NOINHERIT;
CREATE ROLE authenticated NOLOGIN NOINHERIT;
CREATE ROLE service_role NOLOGIN NOINHERIT BYPASSRLS;

CREATE SCHEMA IF NOT EXISTS auth;
CREATE TABLE IF NOT EXISTS auth.users (
  id uuid PRIMARY KEY,
  email text UNIQUE,
  raw_user_meta_data jsonb DEFAULT '{}'::jsonb
);

CREATE OR REPLACE FUNCTION auth.uid() RETURNS uuid
  LANGUAGE sql STABLE AS $$
    SELECT nullif(current_setting('request.jwt.claim.sub', true), '')::uuid
  $$;

CREATE OR REPLACE FUNCTION auth.role() RETURNS text
  LANGUAGE sql STABLE AS $$
    SELECT coalesce(nullif(current_setting('request.jwt.claim.role', true), ''), 'anon')
  $$;

GRANT USAGE ON SCHEMA auth TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION auth.uid() TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION auth.role() TO anon, authenticated, service_role;
GRANT SELECT ON auth.users TO service_role;

-- Supabase's default: the API roles get full table access in public, and RLS
-- is what actually restricts them. The migrations rely on that starting point,
-- so reproduce it rather than pretend it away.
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO anon, authenticated, service_role;
`;

async function main() {
  await rm(DATA_DIR, { recursive: true, force: true });

  const pg = new EmbeddedPostgres({
    databaseDir: DATA_DIR,
    user: "postgres",
    password: "postgres",
    port: PORT,
    persistent: false,
    onLog: () => {},
  });

  await pg.initialise();
  await pg.start();
  const client = pg.getPgClient();
  await client.connect();

  try {
    await client.query(SUPABASE_SHIM);

    const dir = join(process.cwd(), "supabase", "migrations");
    const files = (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort();
    log("Applying migrations in order:");
    for (const file of files) {
      const sql = await readFile(join(dir, file), "utf8");
      await client.query(sql);
      log(`  ${file}`);
    }
    log("");

    // ------------------------------------------------------------------
    // Seed: two developers, one account each, one lead each.
    // ------------------------------------------------------------------
    const idA = "11111111-1111-4111-8111-111111111111";
    const idB = "22222222-2222-4222-8222-222222222222";

    await client.query(
      `insert into public.developer_accounts (slug, name, email, status)
       values ('developer-a', 'Developer A', 'a@developer-a.example', 'active'),
              ('developer-b', 'Developer B', 'b@developer-b.example', 'active')`,
    );
    await client.query(
      `insert into auth.users (id, email) values ($1, 'a@developer-a.example'), ($2, 'b@developer-b.example')`,
      [idA, idB],
    );
    await client.query(
      `insert into public.profiles (id, email, role, developer_slug)
       values ($1, 'a@developer-a.example', 'developer', 'developer-a'),
              ($2, 'b@developer-b.example', 'developer', 'developer-b')`,
      [idA, idB],
    );
    await client.query(
      `insert into public.leads (id, name, phone, developer_slug, project_slug)
       values ('lead-a', 'Lead for A', '+201000000001', 'developer-a', 'proj-a'),
              ('lead-b', 'Lead for B', '+201000000002', 'developer-b', 'proj-b')`,
    );
    await client.query(
      `insert into public.developer_announcements (developer_slug, developer_name, title, content, category)
       values ('developer-a', 'Developer A', 'A bulletin', 'for A', 'launch'),
              ('developer-b', 'Developer B', 'B bulletin', 'for B', 'launch')`,
    );

    /** Run a query as a given role with a given JWT subject. */
    async function as(role, subject, sql, params = []) {
      await client.query("BEGIN");
      try {
        await client.query(`SET LOCAL ROLE ${role}`);
        await client.query(`SELECT set_config('request.jwt.claim.role', $1, true)`, [role]);
        await client.query(`SELECT set_config('request.jwt.claim.sub', $1, true)`, [subject || ""]);
        const result = await client.query(sql, params);
        await client.query("COMMIT");
        return { ok: true, rows: result.rows, rowCount: result.rowCount };
      } catch (error) {
        await client.query("ROLLBACK");
        return { ok: false, error: error.message, code: error.code };
      }
    }

    const expectRows = async (label, role, subject, sql, expected) => {
      const result = await as(role, subject, sql);
      if (!result.ok) return record(false, label, `unexpected error: ${result.error}`);
      const value = result.rows.length ? Object.values(result.rows[0])[0] : null;
      const got = typeof expected === "number" ? Number(value) : value;
      record(got === expected, label, `got ${JSON.stringify(got)}, expected ${JSON.stringify(expected)}`);
    };

    const expectRefusal = async (label, role, subject, sql) => {
      const result = await as(role, subject, sql);
      record(!result.ok, label, result.ok ? "the statement was ALLOWED" : `${result.code}: ${result.error}`);
    };

    log("--- Developer A, signed in with A's token ---");
    await expectRows(
      "A reads only its own leads",
      "authenticated",
      idA,
      "select count(*)::int as n from public.leads",
      1,
    );
    await expectRows(
      "A reading B's leads gets 0 rows",
      "authenticated",
      idA,
      "select count(*)::int as n from public.leads where developer_slug = 'developer-b'",
      0,
    );
    await expectRows(
      "A reading B's bulletins gets 0 rows",
      "authenticated",
      idA,
      "select count(*)::int as n from public.developer_announcements where developer_slug = 'developer-b'",
      0,
    );
    await expectRows(
      "A reading its own bulletins still works",
      "authenticated",
      idA,
      "select count(*)::int as n from public.developer_announcements where developer_slug = 'developer-a'",
      1,
    );
    await expectRefusal(
      "A inserting a bulletin for B is refused",
      "authenticated",
      idA,
      `insert into public.developer_announcements (developer_slug, developer_name, title, content, category)
       values ('developer-b', 'Developer B', 'injected', 'should not land', 'launch')`,
    );
    {
      const result = await as(
        "authenticated",
        idA,
        `insert into public.developer_announcements (developer_slug, developer_name, title, content, category)
         values ('developer-a', 'Developer A', 'own bulletin', 'fine', 'launch') returning id`,
      );
      record(result.ok, "A inserting a bulletin for itself is allowed", result.ok ? "inserted" : result.error);
    }
    await expectRefusal(
      "A moving a lead to B is refused",
      "authenticated",
      idA,
      "update public.leads set developer_slug = 'developer-b' where developer_slug = 'developer-a'",
    );
    {
      const result = await as(
        "authenticated",
        idA,
        "update public.leads set status = 'contacted' where developer_slug = 'developer-a'",
      );
      record(result.ok, "A updating its own lead is allowed", result.ok ? "updated" : result.error);
    }
    await expectRefusal(
      "A promoting itself to admin is refused",
      "authenticated",
      idA,
      `update public.profiles set role = 'admin' where id = '${idA}'`,
    );
    await expectRefusal(
      "A changing its own developer membership is refused",
      "authenticated",
      idA,
      `update public.profiles set developer_slug = 'developer-b' where id = '${idA}'`,
    );
    await expectRefusal(
      "A reading developer_invites is refused",
      "authenticated",
      idA,
      "select * from public.developer_invites",
    );

    log("");
    log("--- Developer B, signed in with B's token ---");
    await expectRows(
      "B reading A's leads gets 0 rows",
      "authenticated",
      idB,
      "select count(*)::int as n from public.leads where developer_slug = 'developer-a'",
      0,
    );
    await expectRows(
      "B reads only its own leads",
      "authenticated",
      idB,
      "select count(*)::int as n from public.leads",
      1,
    );
    await expectRefusal(
      "B inserting a bulletin for A is refused",
      "authenticated",
      idB,
      `insert into public.developer_announcements (developer_slug, developer_name, title, content, category)
       values ('developer-a', 'Developer A', 'injected', 'should not land', 'launch')`,
    );

    log("");
    log("--- Signed out (anon key) ---");
    await expectRows(
      "anon reading leads gets 0 rows",
      "anon",
      null,
      "select count(*)::int as n from public.leads",
      0,
    );
    await expectRows(
      "anon reading bulletins gets 0 rows",
      "anon",
      null,
      "select count(*)::int as n from public.developer_announcements",
      0,
    );
    await expectRows(
      "anon can still read a developer's public name",
      "anon",
      null,
      "select count(*)::int as n from public.developer_accounts",
      2,
    );
    await expectRefusal(
      "anon reading a developer's email is refused",
      "anon",
      null,
      "select email from public.developer_accounts",
    );
    await expectRefusal(
      "anon reading developer_invites is refused",
      "anon",
      null,
      "select * from public.developer_invites",
    );
    await expectRefusal(
      "the old access_code column is gone",
      "anon",
      null,
      "select access_code from public.developer_accounts",
    );

    log("");
    if (failures.length) {
      log(`${failures.length} check(s) failed:`);
      for (const failure of failures) log(`  - ${failure}`);
      process.exitCode = 1;
    } else {
      log("All database-level isolation checks passed.");
    }
  } finally {
    await client.end().catch(() => {});
    await pg.stop().catch(() => {});
    await rm(DATA_DIR, { recursive: true, force: true }).catch(() => {});
  }
}

main().catch((error) => {
  log(`Verification stopped: ${error.message}`);
  process.exitCode = 1;
});
