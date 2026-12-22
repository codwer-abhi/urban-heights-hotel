import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

const slideIntervalMs = 3000;

export function useCarousel(count, { suspended = false, initialSlide = 0 } = {}) {
    const container = useRef(null);
    const [slide, select] = useState(initialSlide);
    const [visible, setVisible] = useState(false);
    const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);

    useEffect(() => {
        const motion = matchMedia('(prefers-reduced-motion: reduce)');
        const preference = () => setPaused(motion.matches);
        let inView = false;
        const update = () => setVisible(inView && !document.hidden);
        const observer = new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting;
            update();
        });
        observer.observe(container.current);
        motion.addEventListener('change', preference);
        document.addEventListener('visibilitychange', update);
        return () => {
            observer.disconnect();
            motion.removeEventListener('change', preference);
            document.removeEventListener('visibilitychange', update);
        };
    }, []);

    useEffect(() => {
        if (!visible || paused || suspended || count < 2) return;
        const timer = window.setInterval(() => {
            select(current => (current + 1) % count);
        }, slideIntervalMs);
        return () => window.clearInterval(timer);
    }, [count, paused, visible, suspended]);

    const move = useCallback(step => {
        select(current => (current + step + count) % count);
    }, [count]);
    const playback = (
        <button aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
            onClick={() => setPaused(value => !value)}>
            {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
    );
    return { container, slide, move, select, playback, paused };
}
