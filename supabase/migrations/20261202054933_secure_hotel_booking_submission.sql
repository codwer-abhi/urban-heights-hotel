/*
# Secure booking submission endpoint

1. New Functions
- `submit_hotel_booking` accepts only the guest-facing booking fields and returns the new request id.
- The function validates dates, guest count, room type, text lengths, and email shape before inserting.
- Internal status and created-at fields are filled by the database and never accepted from the browser.

2. Security Changes
- Direct table privileges remain revoked for `anon` and `authenticated`.
- The function uses a fixed `public` search path and runs with definer rights only for this insert operation.
- Execute access is revoked from `PUBLIC` and granted only to the two client roles needed by this no-sign-in booking flow.

3. Important Notes
- The function is intentionally public because the booking page has no account requirement.
- The browser receives only the request result and cannot read booking records back.
*/

CREATE OR REPLACE FUNCTION public.submit_hotel_booking(
  p_full_name text,
  p_email text,
  p_check_in date,
  p_check_out date,
  p_guests integer,
  p_room_type text,
  p_special_request text DEFAULT NULL
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_booking_id uuid;
BEGIN
  IF p_full_name IS NULL OR char_length(trim(p_full_name)) NOT BETWEEN 2 AND 120 THEN
    RAISE EXCEPTION 'Invalid booking details';
  END IF;

  IF p_email IS NULL OR p_email !~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$' THEN
    RAISE EXCEPTION 'Invalid booking details';
  END IF;

  IF p_check_in IS NULL OR p_check_out IS NULL OR p_check_out <= p_check_in THEN
    RAISE EXCEPTION 'Invalid booking details';
  END IF;

  IF p_guests IS NULL OR p_guests NOT BETWEEN 1 AND 4 THEN
    RAISE EXCEPTION 'Invalid booking details';
  END IF;

  IF p_room_type NOT IN ('Deluxe Room', 'Executive Suite', 'Royal Suite') THEN
    RAISE EXCEPTION 'Invalid booking details';
  END IF;

  IF p_special_request IS NOT NULL AND char_length(p_special_request) > 1000 THEN
    RAISE EXCEPTION 'Invalid booking details';
  END IF;

  INSERT INTO public.hotel_bookings (
    full_name,
    email,
    check_in,
    check_out,
    guests,
    room_type,
    special_request
  )
  VALUES (
    trim(p_full_name),
    lower(trim(p_email)),
    p_check_in,
    p_check_out,
    p_guests,
    p_room_type,
    NULLIF(trim(p_special_request), '')
  )
  RETURNING id INTO v_booking_id;

  RETURN v_booking_id;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.submit_hotel_booking(text, text, date, date, integer, text, text)
  FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION public.submit_hotel_booking(text, text, date, date, integer, text, text)
  TO anon, authenticated;
