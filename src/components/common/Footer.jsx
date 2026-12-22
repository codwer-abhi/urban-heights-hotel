<<<<<<< HEAD
import { hotelListing } from '../../data/location';
=======
>>>>>>> c93df29ea9e7a668be080690cde377753713c322

import {
    ArrowRight,
    Phone,
    Mail,
    Instagram,
    MapPinned
} from 'lucide-react';

function Footer({ navigate }) {
    return (
<<<<<<< HEAD
        <footer id="contact" className="site-footer">
=======
        <footer className="site-footer">
>>>>>>> c93df29ea9e7a668be080690cde377753713c322

            <div className="footer-top">

                <div className="footer-brand">
                    <button className="wordmark" onClick={() => navigate('/')}>
<<<<<<< HEAD
                        <svg width="42" height="46" viewBox="0 0 42 46" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                            <path d="M2 41V17L21 3l19 14v24M7 41V20L21 9l14 11v21M12 22v19m18-19v19M12 32h18M17 19v8q4 6 8 0v-8"/>
                        </svg>
                        <span>Urban Heights<small>Hotel</small></span>
=======
                        <span>Urban</span>
                        <strong>Heights</strong>
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                    </button>

                    <p>
                        A modern classic in<br />
                        the heart of the city.
                    </p>
                </div>

                <div className="footer-links">

                    <div>
                        <p className="eyebrow">Explore</p>
                        <button onClick={() => navigate('/rooms')}>Accommodations</button>
                        <button onClick={() => navigate('/about')}>About</button>
                        <button onClick={() => navigate('/story')}>Our story</button>
                    </div>

                    <div>
                        <p className="eyebrow">Contact</p>

<<<<<<< HEAD
                        <a href="tel:+917524877768">
                            <Phone size={14} /> +91 7524877768
                            </a>
                        <a href="tel:+915223129376"><Phone size={14} /> 0522 3129376
                        </a>

                        <a href="mailto:info@urbanheightshotel.com">
=======
                        <a href="tel:+911145678900">
                            <Phone size={14} /> +91 7524877768
                            <Phone size={14} /> 0522 3129376
                        </a>

                        <a href="mailto:stay@grandmeridian.com">
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                            <Mail size={14} /> info@urbanheightshotel.com
                        </a>

                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noreferrer"
                        >
<<<<<<< HEAD
                            <Instagram size={14} /> Instagram
                        </a>
                        <a href={hotelListing} target="_blank" rel="noopener noreferrer">
=======
                            <Instagram size={14} /> @grandmeridian
                        </a>
                        <a href="">
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                          <MapPinned size={14}/>  E-2/23 Sector H LDA Colony Kanpur Road Lucknow <br /> Near by Ashiyana 226012
                        </a>
                    </div>

                </div>

                <button
                    className="footer-book"
                    onClick={() => navigate('/book')}
                >
                    Book your stay <ArrowRight size={17} />
                </button>

            </div>

            <div className="footer-bottom">
                <span>© 2026 Urban heights Hotel</span>
                <span>Designed for memorable stays</span>
<<<<<<< HEAD
                <span>Lucknow · India</span>
=======
                <span>Kanpur · India</span>
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
            </div>

        </footer>
    );
}

export default Footer;
