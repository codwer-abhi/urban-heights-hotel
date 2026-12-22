/*
# Restrict public booking table access

1. Modified Tables
- `hotel_bookings` keeps the same booking columns and row-level policies.
- Existing broad Data API privileges are removed from the public-facing roles.

2. Security Changes
- `anon` and `authenticated` can only insert the guest-provided booking fields.
- Select, update, and delete privileges are revoked so reservation details remain private.
- The existing insert-only policy remains the only permitted public operation.

3. Important Notes
- The form does not need to read bookings back to the browser.
- Hotel-side workflows can use a separately trusted administrative role later.
*/

REVOKE ALL PRIVILEGES ON TABLE public.hotel_bookings FROM anon, authenticated;

GRANT INSERT (full_name, email, check_in, check_out, guests, room_type, special_request)
  ON public.hotel_bookings TO anon, authenticated;
