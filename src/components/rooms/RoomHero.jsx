import { ArrowUpRight, Images } from 'lucide-react';
import { useRoomSlides } from './useRoomSlides';

export default function RoomHero({ room, gallery, navigate, openPhoto, suspended }) {
    const { container, slide, select, playback, swipe } = useRoomSlides(gallery.length, 0, suspended);

    return (
        <section className="suite-hero" ref={container} {...swipe}
            aria-label={room.name} aria-roledescription="carousel">
            {gallery.map((src, index) => (
                <img key={src} src={src} alt={room.name + ' - View ' + (index + 1)}
                    loading="eager" aria-hidden={slide !== index} />
            ))}
            <div className="suite-intro reveal">
                <button className="back-link" onClick={() => navigate('/rooms')}>
                    All accommodations
                </button>
                <p className="eyebrow">{room.meta}</p>
                <h1>{room.name}<em>in its finest light.</em></h1>
                <p>Thoughtfully designed spaces. Exceptional hospitality.</p>
                <div className="suite-actions">
                    <button className="button button--red" onClick={() => navigate('/book')}>
                        Book your stay <ArrowUpRight size={17} />
                    </button>
                    <a href="#room-rates">From <strong>{room.rate}</strong> / night</a>
                </div>
            </div>
            <div className="suite-controls">
                <button onClick={() => openPhoto(slide)}>
                    <Images size={18} /> {slide + 1} / {gallery.length}
                </button>
                <div>
                    {gallery.map((src, index) => (
                        <button key={src} aria-label={'Show photograph ' + (index + 1)}
                            aria-current={slide === index} onClick={() => select(index)} />
                    ))}
                </div>
                {playback}
            </div>
        </section>
    );
}
