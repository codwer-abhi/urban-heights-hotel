import { useRef, useState } from 'react';
import { Quote, Star } from 'lucide-react';
import { sampleReviews } from '../../data/sampleReviews';
import { useCarousel } from '../common/useCarousel';
import './GuestExperiences.css';

const count = sampleReviews.length;
const cards = sampleReviews.map(({ name, rating, text }) => (
    <article className="guest-card" key={name}>
        <div className="guest-rating" role="img" aria-label={rating + ' out of 5 stars'}>
            {Array.from({ length: 5 }, (_, index) => (
                <Star key={index} size={17} fill={index < rating ? 'currentColor' : 'none'} />
            ))}
            <Quote aria-hidden="true" size={32} />
        </div>
        <p>{text}</p>
        <footer>
            <span aria-hidden="true">{name.split(' ').map(part => part[0]).join('')}</span>
            <div>{name}</div>
        </footer>
    </article>
));

export default function GuestExperiences({ demo = false, roomImage }) {
    const [hovered, setHovered] = useState(false);
    const [touching, setTouching] = useState(false);
    const start = useRef(null);
    const { container, slide, move, playback } = useCarousel(count, { suspended: hovered || touching });

    function finishSwipe(event) {
        setTouching(false);
        const origin = start.current;
        start.current = null;
        if (!origin || event.type === 'pointercancel') return;
        const dx = event.clientX - origin.x;
        const dy = event.clientY - origin.y;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
    }

    return (
        <section className="guest-experiences section-pad" aria-labelledby="guest-title"
            aria-roledescription="carousel" ref={container}
            style={roomImage ? { '--review-photo': 'url("' + roomImage + '")' } : undefined}>
            <header className="reveal">
                <h2 id="guest-title">Guest <em>Experiences</em></h2>
                {demo ? (
                    <p>Sample reviews for demonstration only. Guest names and ratings are fictional.</p>
                ) : (
                    <>
                        <p>Every stay creates a story. Discover what makes our guests feel at home.</p>
                        <p>From warm hospitality and comfortable rooms to memorable experiences, we strive to make every visit special. Explore the experiences shared by our guests.</p>
                    </>
                )}
            </header>
            <div onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true); }}
                onPointerLeave={() => setHovered(false)}>
                <div className="guest-track"
                    onPointerDown={event => {
                        if (event.pointerType === 'mouse' || !event.isPrimary) return;
                        start.current = { x: event.clientX, y: event.clientY };
                        event.currentTarget.setPointerCapture(event.pointerId);
                        setTouching(true);
                    }}
                    onPointerUp={finishSwipe} onPointerCancel={finishSwipe}>
                    {cards.map((card, index) => {
                        // Wrap on the far side of the viewport, outside the animated range.
                        const offset = (index - slide + count + 2) % count - 2;
                        return (
                            <div key={card.key} className="guest-slot" data-offset={offset}
                                style={{ '--offset': offset }} data-distant={offset > 4}>
                                {card}
                            </div>
                        );
                    })}
                </div>
                {demo && <div className="guest-controls">{playback}</div>}
            </div>
        </section>
    );
}
