
import {
    ArrowRight,
    Menu,
    X,
} from 'lucide-react';

function Header({ navigate, menuOpen, setMenuOpen, path }) {
    const links = [
        ['/', 'Home'],
        ['/about', 'About'],
        ['/rooms', 'Accommodations'],
        
    ];

    return (
        <header className="site-header">

            <button
                className="wordmark"
                onClick={() => navigate('/')}
                aria-label="Go to homepage"
            >
                <span>Urban</span>
                <strong>Heights</strong>
            </button>

            <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`}>
                {links.map(([href, label]) => (
                    <button
                        key={href}
                        className={path === href ? 'active' : ''}
                        onClick={() => navigate(href)}
                    >
                        {label}
                    </button>
                ))}

                <button
                    className="mobile-book"
                    onClick={() => navigate('/book')}
                >
                    Book your stay
                </button>
            </nav>

            <button
                className="header-book"
                onClick={() => navigate('/book')}
            >
                Book your stay <ArrowRight size={16} />
            </button>

            <button
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation"
            >
                {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>

        </header>
    );
}

export default Header;
