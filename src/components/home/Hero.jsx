
import {
    ArrowRight,
    ArrowDownRight,
} from 'lucide-react';

import img from "../../public/images/hotelfront.png";
import "./Hero.css";

function Hero({ navigate }) {
    return (
        <section
            className="hero"
            style={{
                backgroundImage: `
                    linear-gradient(
                        rgba(20, 16, 13, 0.744),
                        rgba(20, 16, 13, 0.716)
                    ),
                    url(${img})
                `,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
            }}
        >

            <div className="hero-skyline" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
                <span />
            </div>

            <div className="hero-content reveal">

                <p className="eyebrow">
                    Your city. Your space. Your stay.
                </p>

                <h1>
                    Stay connected.
                    <br />
                    <em>Feel at home.</em>
                </h1>

                <p className="hero-copy">
                    Experience a fresh take on city living,
                    with thoughtfully designed spaces,
                    contemporary comfort and hospitality
                    that moves with your lifestyle.
                </p>

                <div className="hero-actions">

                    <button
                        className="button button--red"
                        onClick={() => navigate('/book')}
                    >
                        Book your stay
                        <ArrowRight size={17} />
                    </button>

                    <button
                        className="text-link"
                        onClick={() => navigate('/story')}
                    >
                        Explore our hotel
                        <ArrowDownRight size={18} />
                    </button>

                </div>
            </div>

            <div className="hero-bottom">

                <span>DESIGNED FOR CITY LIVING</span>

                <span className="scroll-cue">
                    <span />
                    Scroll to explore
                </span>

                <span>Urban Heights Hotel Lucknow</span>

            </div>

        </section>
    );
}

export default Hero;
