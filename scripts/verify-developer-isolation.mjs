#!/usr/bin/env node
// Cross-developer isolation check for the Property Atlas developer portal.
//
// It signs in as a real developer account and records what the live system
// actually answers when that account asks for another developer's portal, its
// rows, and its bulletins. Every check prints the HTTP status and the response
// body it received, so the transcript is evidence rather than an assertion.
//
// What it needs in the environment:
//   SUPABASE_URL                https://<project>.supabase.co
//   SUPABASE_ANON_KEY           the publishable key (safe to hold)
//   SUPABASE_SERVICE_ROLE_KEY   server key. Used only to create and then delete
//                               two throwaway test accounts, their profile rows
//                               and one marked lead per developer. Never printed.
//   PORTAL_BASE_URL             where the app is running, e.g. http://localhost:3000
//
// Optional:
//   DEV_A_SLUG / DEV_B_SLUG     real developer slugs to bind the test accounts to
//                               (default: the first two active developer_accounts)
//
// What it does NOT do: touch a real developer's account, send anything to
// anyone, or leave test rows behind. It refuses to run against a database whose
// developer_accounts table is empty, because that means the migrations have not
// been applied yet.
//
// Usage:
//   SUPABASE_URL=... SUPABASE_ANON_KEY=... SUPABASE_SERVICE_ROLE_KEY=... \
//   PORTAL_BASE_URL=https://propertyatlas.vercel.app \
//   node scripts/verify-developer-isolation.mjs
//
// Exit code 0 means every expectation held. Exit code 1 means at least one did
// not, and the failing line says which.

import { randomBytes, createHash } from "node:crypto";

const SUPABASE_URL = (process.env.SUPABASE_URL || "").replace(/\/+$/, "");
const ANON_KEY = process.env.SUPABASE_ANON_KEY || "";
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
const BASE_URL = (process.env.PORTAL_BASE_URL || "http://localhost:3000").replace(/\/+$/, "");

// Two ways to run:
//   A. two real accounts that already exist (invites created through the admin
//      panel). Give DEV_A_EMAIL / DEV_A_PASSWORD / DEV_A_SLUG and the same for B.
//      No service-role key is needed or used.
//   B. no accounts yet: the script makes two throwaway ones with the
//      service-role key, and deletes them afterwards.
const A_EMAIL = process.env.DEV_A_EMAIL || "";
const A_PASSWORD = process.env.DEV_A_PASSWORD || "";
const B_EMAIL = process.env.DEV_B_EMAIL || "";
const B_PASSWORD = process.env.DEV_B_PASSWORD || "";
const EXISTING_ACCOUNTS = Boolean(A_EMAIL && A_PASSWORD && B_EMAIL && B_PASSWORD);

const failures = [];
const cleanup = [];

function log(line = "") {
  process.stdout.write(`${line}\n`);
}

function record(ok, label, detail) {
  log(`${ok ? "PASS" : "FAIL"}  ${label}`);
  if (detail) log(`      ${detail.replace(/\n/g, "\n      ")}`);
  if (!ok) failures.push(label);
}

async function show(response) {
  const text = await response.text();
  let pretty = text;
  try {
    pretty = JSON.stringify(JSON.parse(text), null, 2);
  } catch {
    /* keep the raw text */
  }
  return `HTTP ${response.status} ${response.statusText}\n${pretty.slice(0, 1200)}`;
}

function rest(path, { token, method = "GET", body, prefer } = {}) {
  const headers = { apikey: SERVICE_KEY || ANON_KEY };
  const bearer = token || SERVICE_KEY || ANON_KEY;
  if (bearer) headers.Authorization = `Bearer ${bearer}`;
  if (body) headers["Content-Type"] = "application/json";
  if (prefer) headers.Prefer = prefer;
  return fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
}

function auth(path, { token, method = "GET", body } = {}) {
  const headers = { apikey: ANON_KEY, "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;
  return fetch(`${SUPABASE_URL}/auth/v1/${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
}

function portal(path, { token, method = "GET", body } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;
  return fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
}

function password() {
  return `Atlas-${randomBytes(18).toString("base64url")}`;
}

async function signIn(email, pass) {
  const response = await auth("token?grant_type=password", {
    method: "POST",
    body: { email, password: pass },
  });
  if (!response.ok) {
    throw new Error(`sign-in failed for ${email}: ${await show(response)}`);
  }
  const payload = await response.json();
  return payload.access_token;
}

async function main() {
  const required = {
    SUPABASE_URL,
    SUPABASE_ANON_KEY: ANON_KEY,
    ...(EXISTING_ACCOUNTS ? {} : { SUPABASE_SERVICE_ROLE_KEY: SERVICE_KEY }),
  };
  const missing = Object.entries(required)
    .filter(([, value]) => !value)
    .map(([name]) => name);

  if (missing.length) {
    log(`Missing environment: ${missing.join(", ")}`);
    log("Either give DEV_A_EMAIL/DEV_A_PASSWORD/DEV_A_SLUG and the same for B");
    log("(two real accounts), or give SUPABASE_SERVICE_ROLE_KEY to create throwaway ones.");
    process.exit(2);
  }

  log(`Portal:   ${BASE_URL}`);
  log(`Database: ${SUPABASE_URL}`);
  log("");

  // ---------------------------------------------------------------------
  // 0. Which developers exist? The test accounts bind to two real slugs.
  // ---------------------------------------------------------------------
  let slugA = process.env.DEV_A_SLUG || "";
  let slugB = process.env.DEV_B_SLUG || "";

  if (!EXISTING_ACCOUNTS) {
    const developersResponse = await rest(
      "developer_accounts?select=slug,name&status=eq.active&order=slug.asc&limit=2",
    );
    const developers = await developersResponse.json();
    if (!Array.isArray(developers) || developers.length < 2) {
      log("Could not read two active developer accounts. Apply the migrations first.");
      log(await show(developersResponse));
      process.exit(2);
    }
    slugA = slugA || developers[0].slug;
    slugB = slugB || developers[1].slug;
  }

  if (!slugA || !slugB) {
    log("Set DEV_A_SLUG and DEV_B_SLUG to the two developers the accounts belong to.");
    process.exit(2);
  }
  if (slugA === slugB) {
    log("Pick two different developer slugs with DEV_A_SLUG and DEV_B_SLUG.");
    process.exit(2);
  }

  log(`Developer A: ${slugA}`);
  log(`Developer B: ${slugB}`);
  log("");

  const stamp = Date.now().toString(36);
  const emailA = EXISTING_ACCOUNTS ? A_EMAIL : `isolation-test-a-${stamp}@propertyatlas.invalid`;
  const emailB = EXISTING_ACCOUNTS ? B_EMAIL : `isolation-test-b-${stamp}@propertyatlas.invalid`;
  const passA = EXISTING_ACCOUNTS ? A_PASSWORD : password();
  const passB = EXISTING_ACCOUNTS ? B_PASSWORD : password();
  const leadMarker = `isolation-test-${stamp}`;

  // ---------------------------------------------------------------------
  // 1. Two named accounts, one per developer, created the same way the invite
  //    flow creates them: auth user + profiles row with the membership.
  // ---------------------------------------------------------------------
  async function createTestDeveloper(email, pass, slug) {
    const created = await auth("admin/users", {
      method: "POST",
      body: { email, password: pass, email_confirm: true, user_metadata: { role: "developer", developer_slug: slug } },
    });
    if (!created.ok) throw new Error(`could not create ${email}: ${await show(created)}`);
    const user = (await created.json()).user || (await created.json());
    const id = user.id;
    cleanup.push(async () => {
      await auth(`admin/users/${id}`, { method: "DELETE" });
    });

    const profile = await rest("profiles", {
      method: "POST",
      prefer: "resolution=merge-duplicates",
      body: [{ id, email, role: "developer", developer_slug: slug, full_name: `Isolation test ${slug}` }],
    });
    if (!profile.ok) throw new Error(`could not create profile for ${email}: ${await show(profile)}`);
    return id;
  }

  function subjectOf(token) {
    try {
      const payload = JSON.parse(Buffer.from(token.split(".")[1], "base64url").toString("utf8"));
      return payload.sub || "";
    } catch {
      return "";
    }
  }

  let userA = "";
  if (EXISTING_ACCOUNTS) {
    log("Using the two accounts that already exist; nothing is created.");
  } else {
    userA = await createTestDeveloper(emailA, passA, slugA);
    await createTestDeveloper(emailB, passB, slugB);
    log(`Created two throwaway developer accounts bound to ${slugA} and ${slugB}.`);
  }

  // One clearly marked lead per developer, so a leak is visible in the output.
  for (const [slug, name] of EXISTING_ACCOUNTS ? [] : [
    [slugA, "Isolation test lead A"],
    [slugB, "Isolation test lead B"],
  ]) {
    const inserted = await rest("leads", {
      method: "POST",
      prefer: "return=representation",
      body: [
        {
          name,
          phone: "+200000000000",
          project_slug: leadMarker,
          project_name: leadMarker,
          developer_slug: slug,
          status: "new",
        },
      ],
    });
    if (!inserted.ok) throw new Error(`could not insert test lead: ${await show(inserted)}`);
    const rows = await inserted.json();
    const id = rows[0]?.id;
    if (id) cleanup.push(async () => rest(`leads?id=eq.${id}`, { method: "DELETE" }));
  }
  if (!EXISTING_ACCOUNTS) log(`Inserted one marked test lead for each developer (${leadMarker}).`);
  log("");

  const tokenA = await signIn(emailA, passA);
  const tokenB = await signIn(emailB, passB);
  if (!userA) userA = subjectOf(tokenA);
  log("Signed in as developer A and developer B through Supabase Auth.");
  log("");

  // ---------------------------------------------------------------------
  // 2. The server refuses A's request for B's portal.
  // ---------------------------------------------------------------------
  log("--- Server gate: developer A asks for developer B's portal ---");
  {
    const response = await portal(`/api/developer/leads?dev=${encodeURIComponent(slugB)}`, {
      token: tokenA,
    });
    const detail = await show(response);
    record(response.status === 403, `GET /api/developer/leads?dev=${slugB} as A -> 403`, detail);
  }
  {
    const response = await portal(`/api/developer/announcements?dev=${encodeURIComponent(slugB)}`, {
      token: tokenA,
    });
    const detail = await show(response);
    record(response.status === 403, `GET /api/developer/announcements?dev=${slugB} as A -> 403`, detail);
  }
  {
    const response = await portal("/api/developer/announcements", {
      token: tokenA,
      method: "POST",
      body: {
        developerSlug: slugB,
        title: "Isolation test bulletin",
        content: "This must never appear in B's portal.",
        category: "launch",
      },
    });
    const detail = await show(response);
    record(response.status === 403, `POST /api/developer/announcements for ${slugB} as A -> 403`, detail);
  }
  {
    const response = await portal("/api/developer/leads");
    const detail = await show(response);
    record(response.status === 401, "GET /api/developer/leads with no token -> 401", detail);
  }
  log("");

  // ---------------------------------------------------------------------
  // 3. A's own portal works, and contains A's rows only.
  // ---------------------------------------------------------------------
  log("--- A's own portal ---");
  {
    const response = await portal(`/api/developer/leads?dev=${encodeURIComponent(slugA)}`, {
      token: tokenA,
    });
    const text = await response.text();
    let ok = response.status === 200;
    let parsed = null;
    try {
      parsed = JSON.parse(text);
    } catch {
      ok = false;
    }
    if (parsed) {
      const foreign = (parsed.leads || []).filter((lead) => lead.developerSlug && lead.developerSlug !== slugA);
      ok = ok && foreign.length === 0;
      if (foreign.length) ok = false;
    }
    record(
      ok,
      `GET /api/developer/leads as A returns only ${slugA}`,
      `HTTP ${response.status}\n${text.slice(0, 900)}`,
    );
  }
  {
    const response = await portal("/api/developer/session", { token: tokenA });
    const text = await response.text();
    let parsed = null;
    try {
      parsed = JSON.parse(text);
    } catch {
      /* reported below */
    }
    record(
      response.status === 200 && parsed?.developerSlug === slugA,
      "GET /api/developer/session as A names A's developer",
      `HTTP ${response.status}\n${text.slice(0, 600)}`,
    );
  }
  log("");

  // ---------------------------------------------------------------------
  // 4. The database refuses too, with A's own token, no server in between.
  // ---------------------------------------------------------------------
  log("--- Database gate: A's token straight at PostgREST ---");
  {
    const response = await rest(`leads?select=id,name,developer_slug&developer_slug=eq.${slugB}`, {
      token: tokenA,
    });
    const text = await response.text();
    let rows = null;
    try {
      rows = JSON.parse(text);
    } catch {
      /* reported below */
    }
    const ok = response.ok && Array.isArray(rows) && rows.length === 0;
    record(ok, `A's token reading ${slugB} leads returns 0 rows`, `HTTP ${response.status}\n${text.slice(0, 600)}`);
  }
  {
    const response = await rest("developer_announcements", {
      token: tokenA,
      method: "POST",
      prefer: "return=representation",
      body: [
        {
          developer_slug: slugB,
          developer_name: "Isolation test",
          title: "Isolation test bulletin",
          content: "This must never appear in B's portal.",
          category: "launch",
        },
      ],
    });
    const text = await response.text();
    const refused = !response.ok;
    if (response.ok) {
      try {
        const rows = JSON.parse(text);
        for (const row of rows) {
          if (row?.id) cleanup.push(async () => rest(`developer_announcements?id=eq.${row.id}`, { method: "DELETE" }));
        }
      } catch {
        /* nothing to clean */
      }
    }
    record(refused, `A's token inserting a bulletin for ${slugB} is refused by RLS`, `HTTP ${response.status}\n${text.slice(0, 900)}`);
  }
  {
    const response = await rest("developer_invites?select=id&limit=1", { token: tokenA });
    const text = await response.text();
    record(!response.ok, "A's token cannot read developer_invites", `HTTP ${response.status}\n${text.slice(0, 400)}`);
  }
  {
    // Scoped to the caller's own row: the only row they could ever touch.
    const scoped = await rest(`profiles?id=eq.${userA}`, {
      token: tokenA,
      method: "PATCH",
      prefer: "return=representation",
      body: { role: "admin" },
    });
    const text = await scoped.text();
    const promoted = scoped.ok && text.includes('"role":"admin"');
    record(!promoted, "A's token cannot promote itself to admin", `HTTP ${scoped.status}\n${text.slice(0, 500)}`);
  }
  log("");

  // ---------------------------------------------------------------------
  // 5. B still sees B, so the refusals above are scoping and not breakage.
  // ---------------------------------------------------------------------
  log("--- B's own portal still works ---");
  {
    const response = await portal(`/api/developer/leads?dev=${encodeURIComponent(slugB)}`, {
      token: tokenB,
    });
    const text = await response.text();
    record(response.status === 200, `GET /api/developer/leads as B for ${slugB} -> 200`, `HTTP ${response.status}\n${text.slice(0, 600)}`);
  }
  {
    const response = await rest(`leads?select=id,developer_slug&developer_slug=eq.${slugA}`, {
      token: tokenB,
    });
    const text = await response.text();
    let rows = null;
    try {
      rows = JSON.parse(text);
    } catch {
      /* reported below */
    }
    record(
      response.ok && Array.isArray(rows) && rows.length === 0,
      `B's token reading ${slugA} leads returns 0 rows`,
      `HTTP ${response.status}\n${text.slice(0, 400)}`,
    );
  }
  log("");

  // ---------------------------------------------------------------------
  // 6. Clean up the test rows and accounts.
  // ---------------------------------------------------------------------
  if (EXISTING_ACCOUNTS) {
    log("--- Cleanup ---");
    log("Nothing to clean up: this run created no accounts and no rows.");
  } else {
    log("--- Cleanup ---");
    for (const step of cleanup.reverse()) {
      try {
        await step();
      } catch (error) {
        log(`cleanup step failed: ${error.message}`);
      }
    }
    const leftovers = await rest(`leads?select=id&project_slug=eq.${leadMarker}`);
    const remaining = leftovers.ok ? await leftovers.json() : [];
    record(
      Array.isArray(remaining) && remaining.length === 0,
      "test leads removed",
      `left: ${JSON.stringify(remaining)}`,
    );
  }
  log("");

  if (failures.length) {
    log(`${failures.length} check(s) failed:`);
    for (const failure of failures) log(`  - ${failure}`);
    process.exit(1);
  }
  log("All isolation checks passed.");
}

main().catch((error) => {
  log(`Verification stopped: ${error.message}`);
  process.exit(1);
});
