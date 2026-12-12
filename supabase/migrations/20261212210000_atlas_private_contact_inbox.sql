-- Apply and verify this migration before enabling ATLAS_PRIVATE_CONTACT_READY.
-- A restrictive policy is ANDed with existing grants, so broker/developer
-- access to other lead rows stays unchanged. The server uses service_role.
BEGIN;
CREATE POLICY "Only the server can read contact inbox rows"
ON public.leads AS RESTRICTIVE FOR SELECT TO anon, authenticated
USING (project_slug IS DISTINCT FROM 'atlas-contact-inbox');
CREATE POLICY "Only the server can update contact inbox rows"
ON public.leads AS RESTRICTIVE FOR UPDATE TO anon, authenticated
USING (project_slug IS DISTINCT FROM 'atlas-contact-inbox')
WITH CHECK (project_slug IS DISTINCT FROM 'atlas-contact-inbox');
CREATE POLICY "Only the server can delete contact inbox rows"
ON public.leads AS RESTRICTIVE FOR DELETE TO anon, authenticated
USING (project_slug IS DISTINCT FROM 'atlas-contact-inbox');
CREATE POLICY "Only the server can insert contact inbox rows"
ON public.leads AS RESTRICTIVE FOR INSERT TO anon, authenticated
WITH CHECK (project_slug IS DISTINCT FROM 'atlas-contact-inbox');
COMMIT;
