-- Rollback for supabase/pending/security_booking_requests_write_rls.sql.
-- Restores ONLY the immediately preceding hardened state (after 0035): staff-only reads stay.
-- WARNING: reopens the two write findings (public insert rule, signed-in-only update rule).
-- Access rules only; no row is changed.
DROP POLICY IF EXISTS "Staff can update booking requests" ON public.booking_requests;
DROP POLICY IF EXISTS "Authenticated users can update booking requests" ON public.booking_requests;
CREATE POLICY "Authenticated users can update booking requests" ON public.booking_requests
  FOR UPDATE USING (auth.role() = 'authenticated'::text);

DROP POLICY IF EXISTS "Anyone can create booking requests" ON public.booking_requests;
CREATE POLICY "Anyone can create booking requests" ON public.booking_requests
  FOR INSERT WITH CHECK (true);
GRANT INSERT ON public.booking_requests TO anon, authenticated;
