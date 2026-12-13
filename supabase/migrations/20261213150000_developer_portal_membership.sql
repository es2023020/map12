-- ============================================================================
-- PROPERTY ATLAS - DEVELOPER PORTAL MEMBERSHIP
-- Migration: 20261213150000_developer_portal_membership.sql
--
-- Replaces the derivable portal passcode (DEV_<SLUG>_2026) with named Supabase
-- Auth accounts, one per developer, bound to exactly one developer_slug, and
-- moves every developer-data decision into the database.
--
-- What this file does:
--
--   1. Adds helper functions so a policy can ask "which developer is calling?"
--      once, instead of re-deriving it with a correlated subquery on profiles
--      (which itself is RLS-protected, so the old policies depended on the
--      caller being allowed to read their own profile row).
--
--   2. Closes two privilege-escalation holes that exist today:
--      a) "Users can update own profile" lets any authenticated user set their
--         own profiles.role to 'admin'. Column grants now stop that, and a
--         trigger rejects the change even if a future grant opens the door.
--      b) "Advisors and Developers can update assigned leads" has
--         WITH CHECK (true), so a developer can move a lead to another
--         developer's slug. The check now pins the row to the caller's slug.
--
--   3. Rewrites the developer policies for leads, developer_announcements,
--      developer_accounts and compounds_overrides to use the helpers.
--
--   4. Adds public.developer_invites: single-use, expiring invites bound to one
--      developer slug. No client role can read or write it; only the server
--      (service_role) touches it.
--
--   5. Drops developer_accounts.access_code. It is the derivable secret, it is
--      no longer used by the app, and leaving the column would keep the door
--      open for the old login to be re-wired.
--
-- Apply in the Supabase SQL editor (or `supabase db push`), then run the checks
-- at the bottom of this file. Safe to apply on a live database: no table is
-- dropped, no row is deleted, and every policy is dropped and recreated inside
-- one transaction.
-- ============================================================================

BEGIN;

-- ----------------------------------------------------------------------------
-- 1. Helpers: who is calling, and which developer do they belong to?
-- ----------------------------------------------------------------------------

-- The caller's profile role, or NULL when there is no profile.
-- SECURITY DEFINER so a policy can read profiles without depending on the
-- profiles RLS policy (that dependency is what made the old policies fragile).
CREATE OR REPLACE FUNCTION public.current_user_role()
  RETURNS text
  LANGUAGE sql
  STABLE
  SECURITY DEFINER
  SET search_path = public, pg_temp
AS $$
  SELECT p.role
  FROM public.profiles p
  WHERE p.id = (SELECT auth.uid())
  LIMIT 1
$$;

-- The developer slug the caller is a member of, or NULL.
-- Deliberately returns NULL for admins: admin access is granted by role, not by
-- membership, so an admin can never be mistaken for a developer of some slug.
CREATE OR REPLACE FUNCTION public.current_developer_slug()
  RETURNS text
  LANGUAGE sql
  STABLE
  SECURITY DEFINER
  SET search_path = public, pg_temp
AS $$
  SELECT p.developer_slug
  FROM public.profiles p
  WHERE p.id = (SELECT auth.uid())
    AND p.role = 'developer'
    AND p.developer_slug IS NOT NULL
  LIMIT 1
$$;

CREATE OR REPLACE FUNCTION public.current_is_admin()
  RETURNS boolean
  LANGUAGE sql
  STABLE
  SECURITY DEFINER
  SET search_path = public, pg_temp
AS $$
  SELECT COALESCE(public.current_user_role() = 'admin', false)
$$;

REVOKE ALL ON FUNCTION public.current_user_role() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.current_developer_slug() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.current_is_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.current_user_role() TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.current_developer_slug() TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.current_is_admin() TO anon, authenticated;

-- ----------------------------------------------------------------------------
-- 2a. profiles: a user may edit their own display fields, never their role
-- ----------------------------------------------------------------------------

-- Table-wide UPDATE for authenticated was what let a user promote themselves.
-- Take it away and hand back only the harmless display columns.
REVOKE UPDATE ON public.profiles FROM anon, authenticated;
GRANT UPDATE (full_name, phone, avatar_url, agency_name)
  ON public.profiles TO authenticated;

-- Belt and braces: even if someone later re-grants table-wide UPDATE, the
-- trigger rejects any change to role, developer_slug or id by a non-admin.
CREATE OR REPLACE FUNCTION public.guard_profile_privileges()
  RETURNS trigger
  LANGUAGE plpgsql
  SECURITY DEFINER
  SET search_path = public, pg_temp
AS $$
BEGIN
  -- service_role (server) requests carry no auth.uid(); they are trusted here,
  -- because the invite flow is the only writer of role/developer_slug.
  IF (SELECT auth.uid()) IS NULL THEN
    RETURN NEW;
  END IF;

  IF public.current_is_admin() THEN
    RETURN NEW;
  END IF;

  IF NEW.role IS DISTINCT FROM OLD.role
     OR NEW.developer_slug IS DISTINCT FROM OLD.developer_slug
     OR NEW.id IS DISTINCT FROM OLD.id THEN
    RAISE EXCEPTION 'Only an administrator can change profile role or developer membership'
      USING ERRCODE = '42501';
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS guard_profile_privileges ON public.profiles;
CREATE TRIGGER guard_profile_privileges
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.guard_profile_privileges();

-- ----------------------------------------------------------------------------
-- 3. leads: a developer sees and edits only its own rows
-- ----------------------------------------------------------------------------

DROP POLICY IF EXISTS "Advisors and Developers can view assigned leads" ON public.leads;
CREATE POLICY "Advisors and Developers can view assigned leads"
  ON public.leads
  FOR SELECT TO authenticated
  USING (
    public.current_user_role() IN ('admin', 'broker')
    OR (
      public.current_user_role() = 'developer'
      AND leads.developer_slug = public.current_developer_slug()
    )
  );

DROP POLICY IF EXISTS "Advisors and Developers can update assigned leads" ON public.leads;
CREATE POLICY "Advisors and Developers can update assigned leads"
  ON public.leads
  FOR UPDATE TO authenticated
  USING (
    public.current_user_role() IN ('admin', 'broker')
    OR (
      public.current_user_role() = 'developer'
      AND leads.developer_slug = public.current_developer_slug()
    )
  )
  WITH CHECK (
    public.current_user_role() IN ('admin', 'broker')
    OR (
      public.current_user_role() = 'developer'
      AND leads.developer_slug = public.current_developer_slug()
    )
  );

-- ----------------------------------------------------------------------------
-- 4. developer_announcements: reading and writing are bound to your own slug
-- ----------------------------------------------------------------------------

-- Until now ANY visitor could read every developer's bulletins ("Public can
-- view announcements" USING (true)). Bulletins carry unpublished pricing and
-- policy notices, and they are another developer's data, so the same rule as
-- leads applies: your own rows, or admin.
DROP POLICY IF EXISTS "Public can view announcements" ON public.developer_announcements;
-- The new name is dropped too, so this file can be re-run without the
-- CREATE colliding with the policy the previous run created.
DROP POLICY IF EXISTS "Members and admins can view announcements" ON public.developer_announcements;
CREATE POLICY "Members and admins can view announcements"
  ON public.developer_announcements
  FOR SELECT TO authenticated
  USING (
    public.current_is_admin()
    OR (
      public.current_user_role() = 'developer'
      AND developer_announcements.developer_slug = public.current_developer_slug()
    )
  );

DROP POLICY IF EXISTS "Developers and Admins can create announcements"
  ON public.developer_announcements;
CREATE POLICY "Developers and Admins can create announcements"
  ON public.developer_announcements
  FOR INSERT TO authenticated
  WITH CHECK (
    public.current_is_admin()
    OR (
      public.current_user_role() = 'developer'
      AND developer_announcements.developer_slug = public.current_developer_slug()
    )
  );

DROP POLICY IF EXISTS "Developers and Admins can edit their own announcements"
  ON public.developer_announcements;
CREATE POLICY "Developers and Admins can edit their own announcements"
  ON public.developer_announcements
  FOR UPDATE TO authenticated
  USING (
    public.current_is_admin()
    OR (
      public.current_user_role() = 'developer'
      AND developer_announcements.developer_slug = public.current_developer_slug()
    )
  )
  WITH CHECK (
    public.current_is_admin()
    OR (
      public.current_user_role() = 'developer'
      AND developer_announcements.developer_slug = public.current_developer_slug()
    )
  );

-- ----------------------------------------------------------------------------
-- 5. developer_accounts: drop the derivable passcode, narrow what is public
-- ----------------------------------------------------------------------------

-- The passcode is gone. Any surviving copy of the old bundle cannot be used
-- against the new portal because there is no longer anything to compare.
ALTER TABLE public.developer_accounts DROP COLUMN IF EXISTS access_code;

-- Public readers only need the shop-window fields. A developer's contact
-- address and phone are for signed-in members and admins, not for the world.
REVOKE SELECT ON public.developer_accounts FROM anon, authenticated;
GRANT SELECT (slug, name, logo, website, status, created_at, updated_at)
  ON public.developer_accounts TO anon;
GRANT SELECT (slug, name, email, logo, website, phone, status, created_at, updated_at)
  ON public.developer_accounts TO authenticated;
REVOKE UPDATE ON public.developer_accounts FROM anon, authenticated;
GRANT UPDATE (name, email, logo, website, phone)
  ON public.developer_accounts TO authenticated;

DROP POLICY IF EXISTS "Developers can update their own account" ON public.developer_accounts;
CREATE POLICY "Developers can update their own account"
  ON public.developer_accounts
  FOR UPDATE TO authenticated
  USING (
    public.current_is_admin()
    OR (
      public.current_user_role() = 'developer'
      AND developer_accounts.slug = public.current_developer_slug()
    )
  )
  WITH CHECK (
    public.current_is_admin()
    OR (
      public.current_user_role() = 'developer'
      AND developer_accounts.slug = public.current_developer_slug()
    )
  );

-- ----------------------------------------------------------------------------
-- 6. compounds_overrides: same rule, expressed with the helpers
-- ----------------------------------------------------------------------------

DROP POLICY IF EXISTS "Admins and Developers can edit their own compound overrides"
  ON public.compounds_overrides;
CREATE POLICY "Admins and Developers can edit their own compound overrides"
  ON public.compounds_overrides
  FOR ALL TO authenticated
  USING (
    public.current_is_admin()
    OR (
      public.current_user_role() = 'developer'
      AND compounds_overrides.developer_slug = public.current_developer_slug()
    )
  )
  WITH CHECK (
    public.current_is_admin()
    OR (
      public.current_user_role() = 'developer'
      AND compounds_overrides.developer_slug = public.current_developer_slug()
    )
  );

-- ----------------------------------------------------------------------------
-- 7. developer_invites: one developer, one email, one use, then it expires
-- ----------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.developer_invites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  developer_slug TEXT NOT NULL REFERENCES public.developer_accounts(slug) ON DELETE CASCADE,
  email TEXT NOT NULL,
  -- SHA-256 of the invite token. The token itself is only ever in the link the
  -- admin sends, never in the database and never in a log.
  token_hash TEXT NOT NULL UNIQUE,
  expires_at TIMESTAMPTZ NOT NULL,
  used_at TIMESTAMPTZ,
  created_by TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_developer_invites_slug
  ON public.developer_invites(developer_slug);
CREATE INDEX IF NOT EXISTS idx_developer_invites_email
  ON public.developer_invites(lower(email));

-- One live invite per (developer, email): re-inviting replaces the old link
-- instead of leaving several valid links in circulation.
CREATE UNIQUE INDEX IF NOT EXISTS idx_developer_invites_one_live
  ON public.developer_invites(developer_slug, lower(email))
  WHERE used_at IS NULL;

ALTER TABLE public.developer_invites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.developer_invites FORCE ROW LEVEL SECURITY;

-- No policies at all, and no grants: anon and authenticated cannot see that
-- invites exist, let alone read a token hash. The server uses service_role,
-- which bypasses RLS, to create and redeem them.
REVOKE ALL ON public.developer_invites FROM PUBLIC, anon, authenticated;

COMMIT;

-- ============================================================================
-- VERIFY AFTER APPLYING
--
-- Signed out (publishable/anon key):
--   select slug, name, status from developer_accounts limit 1;   -- OK
--   select email from developer_accounts limit 1;                -- must fail
--   select * from developer_invites;                             -- must fail
--   select * from leads;                                         -- 0 rows
--
-- Signed in as a developer of slug 'a' (a real member account):
--   select count(*) from leads where developer_slug = 'b';        -- 0
--   insert into developer_announcements(developer_slug, developer_name, title, content)
--     values ('b', 'B', 'x', 'y');                               -- must fail (RLS)
--   update profiles set role = 'admin' where id = auth.uid();     -- must fail
--   update leads set developer_slug = 'b';                        -- must fail
--
-- ROLLBACK (only if something depends on the old behaviour; this does NOT
-- restore the access_code column, which is intentionally gone):
--   DROP TABLE IF EXISTS public.developer_invites;
--   DROP TRIGGER IF EXISTS guard_profile_privileges ON public.profiles;
--   GRANT SELECT, UPDATE ON public.developer_accounts TO anon, authenticated;
--   GRANT UPDATE ON public.profiles TO authenticated;
-- ============================================================================
