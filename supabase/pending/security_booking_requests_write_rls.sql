-- Security remediation step 2 (scan 2026-12-15), follows 0035. Access rules only; no row is read,
-- written or deleted.
-- booking_requests: no direct client insert (the public form goes through submit-booking-request,
-- service_role), and updates only for office/admin/super_admin (public.is_staff).
-- Unchanged: staff read policy (and with it staff realtime), service_role access, token lookup via
-- get-booking-request.
-- Rollback (to the 0035 state): supabase/rollback/security_booking_requests_write_rls_rollback.sql
DO $$ BEGIN
  IF to_regprocedure('public.is_staff(uuid)') IS NULL THEN
    RAISE EXCEPTION 'public.is_staff(uuid) missing; refusing to replace the booking_requests write policies';
  END IF;
END $$;

DROP POLICY IF EXISTS "Anyone can create booking requests" ON public.booking_requests;
REVOKE INSERT ON public.booking_requests FROM PUBLIC, anon, authenticated;

DROP POLICY IF EXISTS "Authenticated users can update booking requests" ON public.booking_requests;
DROP POLICY IF EXISTS "Staff can update booking requests" ON public.booking_requests;
CREATE POLICY "Staff can update booking requests" ON public.booking_requests
  FOR UPDATE TO authenticated
  USING ((SELECT public.is_staff((SELECT auth.uid()))))
  WITH CHECK ((SELECT public.is_staff((SELECT auth.uid()))));
