import { useState } from "react";
import {
    ArrowRight,
    CalendarDays,
    Check,
} from "lucide-react";

import { supabase } from "../../lib/supabase";


const rooms = [
    {
        id: "deluxe",
        name: "Deluxe Room",
    },
    {
        id: "executive",
        name: "Executive Suite",
    },
    {
        id: "royal",
        name: "Royal Suite",
    },
];

function BookingPage({ navigate, complete, setComplete }) {
    const [form, setForm] = useState({
        name: "",
        email: "",
        checkIn: "",
        checkOut: "",
        guests: "2",
        room: "Deluxe Room",
        note: "",
    });

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    const today = new Date().toISOString().split("T")[0];

    const update = (event) => {
        const { name, value } = event.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));

        setError("");
    };

    const submit = async (event) => {
        event.preventDefault();
        setError("");

        if (form.checkOut <= form.checkIn) {
            setError("Check-out date must be after check-in date.");
            return;
        }

        if (!supabase) {
            setError(
                "Booking service is temporarily unavailable. Please call our reservations team."
            );
            return;
        }

        setSubmitting(true);

        try {
            const { error: insertError } = await supabase.rpc(
                "submit_hotel_booking",
                {
                    p_full_name: form.name,
                    p_email: form.email,
                    p_check_in: form.checkIn,
                    p_check_out: form.checkOut,
                    p_guests: Number(form.guests),
                    p_room_type: form.room,
                    p_special_request: form.note || null,
                }
            );

            if (insertError) {
                console.error("Booking Error:", insertError);

                setError(
                    "We could not send your request. Please try again or call our reservations team."
                );

                return;
            }

            setComplete(true);
        } catch (err) {
            console.error("Booking Error:", err);

            setError(
                "Something went wrong. Please try again later."
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (complete) {
        return (
            <section className="booking-success section-pad">
                <div className="success-icon">
                    <Check size={28} />
                </div>

                <p className="eyebrow">Request received</p>

                <h1>
                    Your stay is
                    <br />
                    <em>already taking shape.</em>
                </h1>

                <p>
                    Thank you, {form.name || "and welcome"}.
                    Our reservations team will be in touch shortly
                    to confirm the details of your stay.
                </p>

                <button
                    className="button button--red"
                    onClick={() => navigate("/")}
                >
                    Return home <ArrowRight size={17} />
                </button>
            </section>
        );
    }

    return (
        <section className="booking-page section-pad">

            {/* Booking Heading */}
            <div className="booking-heading reveal">
                <p className="eyebrow">Reservations</p>

                <h1>
                    Make a little
                    <br />
                    <em>room for wonder.</em>
                </h1>

                <p>
                    Tell us how you would like to stay.
                    Our reservations team will take care of the rest.
                </p>
            </div>

            {/* Booking Form */}
            <form
                className="booking-form reveal"
                onSubmit={submit}
            >

                {/* Guest Details */}
                <div className="form-section-title">
                    <span>01</span>
                    <h2>Your details</h2>
                </div>

                <div className="form-grid">

                    <label>
                        Full name

                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={update}
                            required
                            placeholder="Your name"
                        />
                    </label>

                    <label>
                        Email address

                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={update}
                            required
                            placeholder="you@example.com"
                        />
                    </label>

                </div>

                {/* Stay Details */}
                <div className="form-section-title">
                    <span>02</span>
                    <h2>Your stay</h2>
                </div>

                <div className="form-grid">

                    <label>
                        Check in

                        <div className="input-icon">
                            <CalendarDays size={16} />

                            <input
                                type="date"
                                name="checkIn"
                                value={form.checkIn}
                                onChange={update}
                                min={today}
                                required
                            />
                        </div>
                    </label>

                    <label>
                        Check out

                        <div className="input-icon">
                            <CalendarDays size={16} />

                            <input
                                type="date"
                                name="checkOut"
                                value={form.checkOut}
                                onChange={update}
                                min={form.checkIn || today}
                                required
                            />
                        </div>
                    </label>

                    <label>
                        Guests

                        <select
                            name="guests"
                            value={form.guests}
                            onChange={update}
                        >
                            <option value="1">1 guest</option>
                            <option value="2">2 guests</option>
                            <option value="3">3 guests</option>
                            <option value="4">4 guests</option>
                        </select>
                    </label>

                    <label>
                        Room

                        <select
                            name="room"
                            value={form.room}
                            onChange={update}
                        >
                            {rooms.map((room) => (
                                <option key={room.id} value={room.name}>
                                    {room.name}
                                </option>
                            ))}
                        </select>
                    </label>

                </div>

                {/* Special Request */}
                <label className="full-label">
                    Anything we should know?

                    <textarea
                        name="note"
                        value={form.note}
                        onChange={update}
                        placeholder="A celebration, a preference, a quiet request..."
                        rows="4"
                    />
                </label>

                {/* Error Message */}
                {error && (
                    <p className="form-error" role="alert">
                        {error}
                    </p>
                )}

                {/* Submit Button */}
                <button
                    type="submit"
                    className="button button--red submit-button"
                    disabled={submitting}
                >
                    {submitting
                        ? "Sending request..."
                        : "Request your stay"}

                    <ArrowRight size={17} />
                </button>

                <p className="form-note">
                    By submitting, you are requesting a reservation.
                    No payment is taken at this stage.
                </p>

            </form>
        </section>
    );
}

export default BookingPage;