-- Security remediation (scan 2026-12-15): access rules only, no row is read, written or deleted.
-- 1) booking_requests: reads only for office/admin/super_admin (public.is_staff). The public
--    submit/confirmation flow is unaffected: submit-booking-request and get-booking-request use
--    service_role (bypasses RLS) and return one request by its secret token. No public list access.
-- 2) bc_2627_course_period_sources / bc_2627_course_product_variants: RLS on, no policies, no
--    anon/authenticated privileges. Only service_role callers exist (course-booking,
--    staff-group-booking, course-management, product-management and service-only SQL functions).
-- Rollback: supabase/rollback/security_booking_requests_bc_sources_rls_rollback.sql
DO $$ BEGIN
  IF to_regprocedure('public.is_staff(uuid)') IS NULL THEN
    RAISE EXCEPTION 'public.is_staff(uuid) missing; refusing to replace the booking_requests read policy';
  END IF;
END $$;

DROP POLICY IF EXISTS "Anyone can view requests by magic token" ON public.booking_requests;
DROP POLICY IF EXISTS "Staff can view booking requests" ON public.booking_requests;
CREATE POLICY "Staff can view booking requests" ON public.booking_requests
  FOR SELECT TO authenticated
  USING ((SELECT public.is_staff((SELECT auth.uid()))));
REVOKE SELECT ON public.booking_requests FROM PUBLIC, anon;

ALTER TABLE public.bc_2627_course_period_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bc_2627_course_product_variants ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.bc_2627_course_period_sources, public.bc_2627_course_product_variants FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.bc_2627_course_period_sources, public.bc_2627_course_product_variants TO service_role;
