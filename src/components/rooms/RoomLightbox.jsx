import { useEffect } from 'react';
import { X } from 'lucide-react';
import { useRoomSlides } from './useRoomSlides';

export default function RoomLightbox({ gallery, name, initialSlide, onClose }) {
    const { container, slide, move, playback, swipe } = useRoomSlides(gallery.length, initialSlide);

    useEffect(() => {
        const handleKeyDown = event => {
            if (event.key === 'Escape') onClose();
            if (event.key === 'ArrowLeft') move(-1);
            if (event.key === 'ArrowRight') move(1);
        };
        const overflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = overflow;
        };
    }, [move, onClose]);

    return (
        <div ref={container} className="gallery-lightbox" role="dialog" aria-modal="true"
            aria-label="Room image gallery" onClick={onClose}>
            <button className="lightbox-close" aria-label="Close gallery" autoFocus>
                <X size={26} />
            </button>
            <div className="lightbox-content" onClick={event => event.stopPropagation()}>
                <div className="lightbox-photos" {...swipe}>
                    {gallery.map((src, index) => (
                        <img key={src} src={src} loading="eager" aria-hidden={slide !== index}
                            alt={name + ' - View ' + (index + 1)} />
                    ))}
                </div>
                <div className="lightbox-caption">
                    <span>{name}</span>
                    {playback}
                    <span>{slide + 1} / {gallery.length}</span>
                </div>
            </div>
        </div>
    );
}
