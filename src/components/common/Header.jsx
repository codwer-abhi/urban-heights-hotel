<<<<<<< HEAD
import { useEffect, useState } from 'react';
=======
>>>>>>> c93df29ea9e7a668be080690cde377753713c322

import {
    ArrowRight,
    Menu,
    X,
} from 'lucide-react';

function Header({ navigate, menuOpen, setMenuOpen, path }) {
<<<<<<< HEAD
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const update = () => setScrolled(window.scrollY > 36);
        update();
        window.addEventListener('scroll', update, { passive: true });
        return () => window.removeEventListener('scroll', update);
    }, []);

    const links = [
        ['/', 'Home'],
        ['/about', 'About'],
        ['/rooms', 'Rooms & Suites'],
        ['/story', 'Our Story'],
=======
    const links = [
        ['/', 'Home'],
        ['/about', 'About'],
        ['/rooms', 'Accommodations'],
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
        
    ];

    return (
<<<<<<< HEAD
        <header className={scrolled || menuOpen || path === "/book" ? "site-header solid" : "site-header"}>

            <button
                className="wordmark"
                onClick={() => { setMenuOpen(false); navigate('/'); window.scrollTo(0, 0); }}
                aria-label="Go to homepage"
            >
                <svg width="42" height="46" viewBox="0 0 42 46" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                            <path d="M2 41V17L21 3l19 14v24M7 41V20L21 9l14 11v21M12 22v19m18-19v19M12 32h18M17 19v8q4 6 8 0v-8"/>
                        </svg>
                        <span>Urban Heights<small>Hotel</small></span>
=======
        <header className="site-header">

            <button
                className="wordmark"
                onClick={() => navigate('/')}
                aria-label="Go to homepage"
            >
                <span>Urban</span>
                <strong>Heights</strong>
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
            </button>

            <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`}>
                {links.map(([href, label]) => (
                    <button
                        key={href}
                        className={path === href ? 'active' : ''}
<<<<<<< HEAD
                        onClick={() => { setMenuOpen(false); navigate(href); }}
=======
                        onClick={() => navigate(href)}
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                    >
                        {label}
                    </button>
                ))}

<<<<<<< HEAD
                <button onClick={() => {
                    setMenuOpen(false);
                    document.getElementById('contact').scrollIntoView();
                }}>Contact</button>
                <button
                    className="mobile-book"
                    onClick={() => { setMenuOpen(false); navigate('/book'); }}
=======
                <button
                    className="mobile-book"
                    onClick={() => navigate('/book')}
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                >
                    Book your stay
                </button>
            </nav>

            <button
                className="header-book"
<<<<<<< HEAD
                onClick={() => { setMenuOpen(false); navigate('/book'); }}
=======
                onClick={() => navigate('/book')}
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
            >
                Book your stay <ArrowRight size={16} />
            </button>

            <button
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
<<<<<<< HEAD
                aria-expanded={menuOpen}
=======
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                aria-label="Toggle navigation"
            >
                {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>

        </header>
    );
}

export default Header;
