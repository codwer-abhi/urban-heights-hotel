
import { useEffect, useState } from 'react';

import Header from './components/common/Header';
import Footer from './components/common/Footer';

import HomePage from './components/home/HomePage';
import RoomsPage from './components/rooms/RoomsPage';
import RoomPage from './components/rooms/RoomPage';
import DiningPage from './components/dining/DiningPage';

import AboutPage from './components/about/AboutPage';
import StoryPage from './components/about/StoryPage';

import BookingPage from './components/booking/BookingPage';

function App() {
  const [path, setPath] = useState(window.location.pathname);
  const [menuOpen, setMenuOpen] = useState(false);
<<<<<<< HEAD

=======
  const [cursor, setCursor] = useState({ x: -100, y: -100 });
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
  const [bookingComplete, setBookingComplete] = useState(false);

  // Browser navigation
  useEffect(() => {
    const handlePopState = () => {
      setPath(window.location.pathname);
    };

<<<<<<< HEAD
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);

=======
    const handlePointerMove = (event) => {
      setCursor({
        x: event.clientX,
        y: event.clientY,
      });
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('pointermove', handlePointerMove);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('pointermove', handlePointerMove);
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
    };
  }, []);

  // Page change effects
  useEffect(() => {
    setMenuOpen(false);
    setBookingComplete(false);

    window.scrollTo({
      top: 0,
<<<<<<< HEAD
      behavior: 'instant',
=======
      behavior: 'smooth',
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
    });

    const revealItems = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
<<<<<<< HEAD
      { threshold: 0.01 }
=======
      { threshold: 0.12 }
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, [path]);

  // Navigation
  const navigate = (nextPath) => {
    window.history.pushState({}, '', nextPath);
    setPath(nextPath);
  };

  // Page rendering
  const renderPage = () => {
    if (path === '/rooms') {
      return <RoomsPage navigate={navigate} />;
    }

    if (path === '/dining') {
      return <DiningPage navigate={navigate} />;
    }

    if (path === '/about') {
      return <AboutPage navigate={navigate} />;
    }

    if (path === '/story') {
      return <StoryPage navigate={navigate} />;
    }

    if (path === '/book') {
      return (
        <BookingPage
          navigate={navigate}
          complete={bookingComplete}
          setComplete={setBookingComplete}
        />
      );
    }

    if (path.startsWith('/rooms/')) {
      return (
        <RoomPage
          navigate={navigate}
          roomId={path.split('/')[2]}
        />
      );
    }

    return <HomePage navigate={navigate} />;
  };

  return (
    <div className="app-shell">

<<<<<<< HEAD
=======
      <div
        className="cursor-glow"
        style={{
          transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)`,
        }}
      />

>>>>>>> c93df29ea9e7a668be080690cde377753713c322
      <Header
        navigate={navigate}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        path={path}
      />

      <main>{renderPage()}</main>

      <Footer navigate={navigate} />

    </div>
  );
}

export default App;
