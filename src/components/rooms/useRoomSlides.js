import { useRef, useState } from 'react';
import { useCarousel } from '../common/useCarousel';

export function useRoomSlides(count, initialSlide = 0, suspended = false) {
    const start = useRef(null);
    const [touching, setTouching] = useState(false);
    const carousel = useCarousel(count, { initialSlide, suspended: touching || suspended });

    function reset() {
        start.current = null;
        setTouching(false);
    }

    const swipe = {
        onTouchStart(event) {
            if (event.touches.length !== 1) return reset();
            start.current = event.touches[0];
            setTouching(true);
        },
        onTouchEnd(event) {
            if (!start.current) return;
            const end = event.changedTouches[0];
            const dx = end.clientX - start.current.clientX;
            const dy = end.clientY - start.current.clientY;
            if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy)) {
                carousel.move(dx < 0 ? 1 : -1);
            }
            reset();
        },
        onTouchCancel: reset,
    };
    return { ...carousel, swipe };
}
