-- ============================================================================
-- PROPERTY ATLAS - RLS HARDENING
-- Migration: 20261207120000_property_atlas_rls_hardening.sql
--
-- Fixes two policies created by 20261124000000_property_atlas_schema.sql:
--
--   1. "Public can view active developer accounts" granted SELECT on the whole
--      developer_accounts row to anon, including the access_code column. With a
--      publishable key (which is public by design) anyone could read every
--      developer's portal passcode. Column level grants now exclude access_code.
--
--   2. "Admins and Developers can edit compound overrides" let ANY developer
--      edit ANY row. The announcements policy it was modelled on works because
--      developer_announcements carries developer_slug; compounds_overrides did
--      not, so this adds the column and checks it.
--
-- Status: written to be safe to apply whether or not the database is live. It
-- has NOT been executed against a live database. Apply it in the Supabase SQL
-- editor or with `supabase db push`, then re-run the two checks in the comments
-- at the bottom of this file.
-- ============================================================================

-- 1. developer_accounts: stop exposing access_code ---------------------------

-- Supabase grants table-wide SELECT to anon and authenticated by default, so a
-- column has to be taken away explicitly before a narrower grant means anything.
REVOKE SELECT ON public.developer_accounts FROM anon;
REVOKE SELECT ON public.developer_accounts FROM authenticated;

GRANT SELECT (slug, name, email, logo, website, phone, status, created_at, updated_at)
  ON public.developer_accounts TO anon, authenticated;

-- Keep UPDATE on the row the developer owns, but keep access_code out of it so a
-- hijacked developer session cannot rewrite its own passcode.
REVOKE UPDATE ON public.developer_accounts FROM authenticated;
GRANT UPDATE (name, email, logo, website, phone, status)
  ON public.developer_accounts TO authenticated;

-- The row level policy stays as it is: anon only sees rows with status='active'.
-- No INSERT or DELETE grant is given to anon or authenticated on this table.

-- 2. compounds_overrides: a developer may only touch its own rows -------------

-- The row needs to say which developer owns the project. Existing rows keep a
-- NULL here, which means only admins can edit them until they are backfilled.
ALTER TABLE public.compounds_overrides
  ADD COLUMN IF NOT EXISTS developer_slug TEXT;

CREATE INDEX IF NOT EXISTS idx_compounds_overrides_developer_slug
  ON public.compounds_overrides(developer_slug);

DROP POLICY IF EXISTS "Admins and Developers can edit compound overrides"
  ON public.compounds_overrides;

CREATE POLICY "Admins and Developers can edit their own compound overrides"
  ON public.compounds_overrides
  FOR ALL TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = (SELECT auth.uid())
        AND (
          profiles.role = 'admin'
          OR (
            profiles.role = 'developer'
            AND profiles.developer_slug IS NOT NULL
            AND profiles.developer_slug = compounds_overrides.developer_slug
          )
        )
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = (SELECT auth.uid())
        AND (
          profiles.role = 'admin'
          OR (
            profiles.role = 'developer'
            AND profiles.developer_slug IS NOT NULL
            AND profiles.developer_slug = compounds_overrides.developer_slug
          )
        )
    )
  );

-- The public read policy on compounds_overrides is unchanged and intentional:
-- price and status overrides are shop-window data.

-- ============================================================================
-- VERIFY AFTER APPLYING (run these two as the anon key, from anywhere)
--
--   select slug, name, status from developer_accounts limit 1;   -- OK
--   select access_code from developer_accounts limit 1;          -- must fail
--
-- ROLLBACK (only if something depends on the old behaviour)
--   GRANT SELECT, UPDATE ON public.developer_accounts TO anon, authenticated;
--   DROP POLICY IF EXISTS "Admins and Developers can edit their own compound overrides"
--     ON public.compounds_overrides;
--   CREATE POLICY "Admins and Developers can edit compound overrides"
--     ON public.compounds_overrides FOR ALL TO authenticated
--     USING (EXISTS (SELECT 1 FROM public.profiles
--       WHERE profiles.id = auth.uid()
--         AND (profiles.role = 'admin' OR profiles.role = 'developer')));
-- ============================================================================
