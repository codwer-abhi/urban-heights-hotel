import { useEffect, useState } from 'react';

import {
    ArrowRight,
    Menu,
    X,
} from 'lucide-react';

function Header({ navigate, menuOpen, setMenuOpen, path }) {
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
        
    ];

    return (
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
            </button>

            <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`}>
                {links.map(([href, label]) => (
                    <button
                        key={href}
                        className={path === href ? 'active' : ''}
                        onClick={() => { setMenuOpen(false); navigate(href); }}
                    >
                        {label}
                    </button>
                ))}

                <button onClick={() => {
                    setMenuOpen(false);
                    document.getElementById('contact').scrollIntoView();
                }}>Contact</button>
                <button
                    className="mobile-book"
                    onClick={() => { setMenuOpen(false); navigate('/book'); }}
                >
                    Book your stay
                </button>
            </nav>

            <button
                className="header-book"
                onClick={() => { setMenuOpen(false); navigate('/book'); }}
            >
                Book your stay <ArrowRight size={16} />
            </button>

            <button
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-expanded={menuOpen}
                aria-label="Toggle navigation"
            >
                {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>

        </header>
    );
}

export default Header;
