
import {
    ArrowRight,
    Phone,
    Mail,
    Instagram,
    MapPinned
} from 'lucide-react';

function Footer({ navigate }) {
    return (
        <footer className="site-footer">

            <div className="footer-top">

                <div className="footer-brand">
                    <button className="wordmark" onClick={() => navigate('/')}>
                        <span>Urban</span>
                        <strong>Heights</strong>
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

                        <a href="tel:+911145678900">
                            <Phone size={14} /> +91 7524877768
                            <Phone size={14} /> 0522 3129376
                        </a>

                        <a href="mailto:stay@grandmeridian.com">
                            <Mail size={14} /> info@urbanheightshotel.com
                        </a>

                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <Instagram size={14} /> @grandmeridian
                        </a>
                        <a href="">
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
                <span>Kanpur · India</span>
            </div>

        </footer>
    );
}

export default Footer;
