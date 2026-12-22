<<<<<<< HEAD
import { room, suite, entrance, mobilePhoto } from './photoSources';
import { useCarousel } from '../common/useCarousel';
import { ArrowRight, ArrowDown, ArrowUpRight } from 'lucide-react';
import './Hero.css';

const photos = [
    [room, 'Deluxe Room'],
    [suite, 'Executive Suite'],
    [entrance, 'Hotel entrance'],
];

function Hero({ navigate }) {
    const { container, slide, playback, paused } = useCarousel(photos.length);

    return (
        <section className="arrival" ref={container} aria-roledescription="carousel" aria-label="Urban Heights Hotel">
            {photos.map(([src, alt], index) => (
                <picture key={src}>
                    <source media="(max-width: 540px)" srcSet={mobilePhoto(src)} />
                    <img src={src} alt={alt} aria-hidden={slide !== index}
                    className={slide === index ? 'in-view' : ''}
                    loading="eager" />
                </picture>
            ))}
            <div className="arrival-copy">
                <p className="eyebrow">Lucknow, India</p>
                <h1>Stay connected.<br /><em>Feel at home.</em></h1>
                <p>Experience a fresh take on city living, with thoughtfully designed spaces, contemporary comfort and hospitality that moves with your lifestyle.</p>
                <div className="arrival-actions">
                    <button className="button" onClick={() => navigate('/book')}>
                        Book your stay <ArrowRight size={18} />
                    </button>
                    <button className="text-link" onClick={() => navigate('/story')}>
                        Explore our hotel <ArrowUpRight size={17} />
                    </button>
                </div>
            </div>
            <div className="photo-controls">
                <div aria-live={paused ? 'polite' : 'off'} aria-label={photos[slide][1]}>
                    0{slide + 1}
                    <span><i style={{ width: ((slide + 1) / photos.length * 100) + '%' }} /></span>
                    0{photos.length}
                </div>
                <a href="#arrival"><ArrowDown size={16} /> Scroll to explore</a>
                <div>
                    {playback}
                </div>
            </div>
=======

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

>>>>>>> c93df29ea9e7a668be080690cde377753713c322
        </section>
    );
}

export default Hero;
