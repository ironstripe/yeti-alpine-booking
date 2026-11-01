ALTER TABLE public.instructors ADD COLUMN website_snowli_fact text;
ALTER TABLE public.instructors ADD CONSTRAINT instructors_website_snowli_fact_length CHECK (website_snowli_fact IS NULL OR char_length(website_snowli_fact) <= 120);
GRANT SELECT (website_snowli_fact) ON public.instructors TO authenticated;
COMMENT ON COLUMN public.instructors.website_snowli_fact IS 'Optional public website fact; staff publication only, omission preserves, hiding retains. No backfill.';