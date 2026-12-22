/*
# Create hotel booking requests

1. New Tables
- `hotel_bookings` stores reservation requests submitted through the public booking form.
- `id` is a generated unique identifier for each request.
- `full_name`, `email`, `check_in`, `check_out`, `guests`, and `room_type` store the requested stay details.
- `special_request` stores an optional guest note.
- `status` tracks the request lifecycle and defaults to `pending`.
- `created_at` records when the request was received.

2. Security
- Row level security is enabled on `hotel_bookings`.
- The public booking form can insert only the guest-provided booking columns.
- Status and timestamp columns are protected by column-level grants and database defaults.
- Public select, update, and delete policies intentionally deny access so guest contact details are not exposed through the browser.
- Authenticated clients receive the same insert-only access because this first version has no sign-in screen.

3. Important Notes
- This is a single-tenant reservation inbox for the hotel team.
- Date and guest-count checks reject malformed requests at the database boundary.
- No payment is captured by this request form.
*/

CREATE TABLE IF NOT EXISTS public.hotel_bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL CHECK (char_length(full_name) BETWEEN 2 AND 120),
  email text NOT NULL CHECK (char_length(email) BETWEEN 5 AND 320),
  check_in date NOT NULL,
  check_out date NOT NULL,
  guests integer NOT NULL DEFAULT 2 CHECK (guests BETWEEN 1 AND 4),
  room_type text NOT NULL CHECK (room_type IN ('Deluxe Room', 'Executive Suite', 'Royal Suite')),
  special_request text CHECK (special_request IS NULL OR char_length(special_request) <= 1000),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled')),
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (check_out > check_in)
);

ALTER TABLE public.hotel_bookings ENABLE ROW LEVEL SECURITY;

GRANT INSERT (full_name, email, check_in, check_out, guests, room_type, special_request)
  ON public.hotel_bookings TO anon, authenticated;

DROP POLICY IF EXISTS "Public can submit booking requests" ON public.hotel_bookings;
CREATE POLICY "Public can submit booking requests"
  ON public.hotel_bookings FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Public cannot read booking requests" ON public.hotel_bookings;
CREATE POLICY "Public cannot read booking requests"
  ON public.hotel_bookings FOR SELECT
  TO anon, authenticated
  USING (false);

DROP POLICY IF EXISTS "Public cannot update booking requests" ON public.hotel_bookings;
CREATE POLICY "Public cannot update booking requests"
  ON public.hotel_bookings FOR UPDATE
  TO anon, authenticated
  USING (false)
  WITH CHECK (false);

DROP POLICY IF EXISTS "Public cannot delete booking requests" ON public.hotel_bookings;
CREATE POLICY "Public cannot delete booking requests"
  ON public.hotel_bookings FOR DELETE
  TO anon, authenticated
  USING (false);
