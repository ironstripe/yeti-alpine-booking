-- Rollback for supabase/pending/security_booking_requests_bc_sources_rls.sql.
-- WARNING: restores the exact pre-2026-12-15 state and therefore REOPENS the scan findings
-- (public read of booking_requests, both course-source tables readable/writable by any signed-in user).
-- Run only when a legitimate caller is proven blocked; prefer adding a narrow policy instead.
-- Access rules only; no row is changed.
DROP POLICY IF EXISTS "Staff can view booking requests" ON public.booking_requests;
DROP POLICY IF EXISTS "Anyone can view requests by magic token" ON public.booking_requests;
CREATE POLICY "Anyone can view requests by magic token" ON public.booking_requests FOR SELECT USING (true);
GRANT SELECT ON public.booking_requests TO anon;

ALTER TABLE public.bc_2627_course_period_sources DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.bc_2627_course_product_variants DISABLE ROW LEVEL SECURITY;
GRANT ALL ON public.bc_2627_course_period_sources, public.bc_2627_course_product_variants TO authenticated;
