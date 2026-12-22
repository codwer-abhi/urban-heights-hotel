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
        </section>
    );
}

export default Hero;
