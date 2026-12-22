
import { useEffect, useState } from 'react';

import {
    Check,
    ArrowRight,
    Users,
    BedDouble,
    Maximize,
    Eye,
    Sparkles,
    CalendarDays,
    Wifi,
<<<<<<< HEAD
    Images,
} from 'lucide-react';

import GuestExperiences from '../home/GuestExperiences';
import RoomHero from './RoomHero';
import './RoomDetail.css';
import RoomLightbox from './RoomLightbox';
=======
    X,
    ChevronLeft,
    ChevronRight,
    Images,
} from 'lucide-react';

>>>>>>> c93df29ea9e7a668be080690cde377753713c322
import { rooms } from '../../data/hotelData';

function RoomPage({ navigate, roomId }) {

    // Find selected room
    const room = rooms.find(
        (item) => item.id === roomId
    ) || rooms[0];

    // Guest selection
    const [guests, setGuests] = useState(1);

    // Gallery selection
    const [selectedImage, setSelectedImage] = useState(null);

    // Room gallery images
    const gallery = room.gallery?.length
        ? room.gallery
        : [room.image];

    // Reset states when room changes
    useEffect(() => {
        setGuests(1);
        setSelectedImage(null);
    }, [roomId]);

    // Calculate room price
    const calculatePrice = () => {
        if (guests === 1) {
            return room.pricing.single;
        }

        if (guests === 2) {
            return room.pricing.double;
        }

        return (
            room.pricing.double +
            (guests - 2) * room.pricing.extraPerson
        );
    };

    const totalPrice = calculatePrice();
    const extraGuests = Math.max(0, guests - 2);

<<<<<<< HEAD
    return (
        <div className="room-detail">
            <RoomHero key={room.id} room={room} gallery={gallery} suspended={selectedImage !== null}
                navigate={navigate} openPhoto={setSelectedImage} />
=======
    // Gallery navigation
    const showPreviousImage = () => {
        setSelectedImage((current) =>
            current === 0
                ? gallery.length - 1
                : current - 1
        );
    };

    const showNextImage = () => {
        setSelectedImage((current) =>
            current === gallery.length - 1
                ? 0
                : current + 1
        );
    };

    // Keyboard controls and body scroll lock
    useEffect(() => {
        if (selectedImage === null) return;

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setSelectedImage(null);
            }

            if (event.key === 'ArrowLeft') {
                showPreviousImage();
            }

            if (event.key === 'ArrowRight') {
                showNextImage();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        };
    }, [selectedImage, gallery.length]);

    return (
        <>

            {/* ROOM HERO SECTION */}

            <section
                className={`room-detail-hero ${room.scene}`}
                style={{
                    backgroundImage: `
                        linear-gradient(
                            rgba(20, 17, 14, 0.45),
                            rgba(20, 17, 14, 0.65)
                        ),
                        url("${room.image}")
                    `,
                }}
            >

                <div className="room-detail-overlay">

                    <button
                        className="back-link"
                        onClick={() => navigate('/rooms')}
                    >
                        ← All accommodations
                    </button>

                    <p className="eyebrow">
                        {room.meta}
                    </p>

                    <h1>
                        {room.name}
                        <br />
                        <em>in its finest light.</em>
                    </h1>

                    <p className="room-hero-caption">
                        Thoughtfully designed spaces.
                        Exceptional hospitality.
                    </p>

                </div>

            </section>

>>>>>>> c93df29ea9e7a668be080690cde377753713c322

            {/* ROOM DETAILS SECTION */}

            <section className="detail-layout section-pad">

<<<<<<< HEAD
                <div className="detail-lead reveal">
=======
                <div className="detail-lead">
>>>>>>> c93df29ea9e7a668be080690cde377753713c322

                    <p className="eyebrow">
                        A room to call yours
                    </p>

                    <h2>
                        {room.description}
                    </h2>

                    <div className="room-quick-info">

                        <span>
                            <Maximize size={16} />
                            {room.size}
                        </span>

                        <span>
                            <Users size={16} />
                            {room.occupancy}
                        </span>

                        <span>
                            <BedDouble size={16} />
                            {room.bedType}
                        </span>

                        <span>
                            <Eye size={16} />
                            {room.view}
                        </span>

                    </div>

                    <button
                        className="button button--red"
                        onClick={() => navigate('/book')}
                    >
                        Reserve this room
                        <ArrowRight size={17} />
                    </button>

                </div>


                {/* FEATURES PANEL */}

<<<<<<< HEAD
                <div className="detail-panel reveal">
=======
                <div className="detail-panel">
>>>>>>> c93df29ea9e7a668be080690cde377753713c322

                    <p>
                        Everything has been considered for an
                        effortless and memorable stay.
                    </p>

                    <ul>
                        {room.features.map((feature) => (
                            <li key={feature}>
                                <Check size={15} />
                                {feature}
                            </li>
                        ))}
                    </ul>

                    <div className="rate-row">

                        <span>
                            From <strong>₹{room.pricing.single.toLocaleString('en-IN')}</strong> / night
                        </span>

                        <span>
                            Best available rate
                        </span>

                    </div>

                </div>

            </section>


            {/* ROOM HIGHLIGHTS */}

            <section className="room-highlights section-pad">

<<<<<<< HEAD
                <div className="room-section-heading reveal">
=======
                <div className="room-section-heading">
>>>>>>> c93df29ea9e7a668be080690cde377753713c322

                    <p className="eyebrow">
                        The experience
                    </p>

                    <h2>
                        Thoughtful details.
                        <br />
                        <em>Exceptional comfort.</em>
                    </h2>

                </div>

                <div className="highlights-grid">

                    {room.highlights.map((item, index) => (
                        <div
                            className="highlight-item"
                            key={index}
                        >
                            <Sparkles size={21} />
                            <p>{item}</p>
                        </div>
                    ))}

                </div>

            </section>


            {/* ROOM GALLERY */}

            <section className="room-gallery section-pad">

<<<<<<< HEAD
                <div className="room-gallery-heading reveal">
=======
                <div className="room-gallery-heading">
>>>>>>> c93df29ea9e7a668be080690cde377753713c322

                    <div>
                        <p className="eyebrow">
                            A closer look
                        </p>

                        <h2>
                            Explore your
                            <br />
                            <em>private retreat.</em>
                        </h2>
                    </div>

                    <span className="gallery-count">
                        <Images size={17} />
                        {gallery.length} Photographs
                    </span>

                </div>


<<<<<<< HEAD
                <div className="room-gallery-grid" data-count={gallery.length}>
=======
                <div className="room-gallery-grid">
>>>>>>> c93df29ea9e7a668be080690cde377753713c322

                    {gallery.map((image, index) => (

                        <button
                            type="button"
                            className={`gallery-image gallery-image-${index + 1}`}
                            key={`${image}-${index}`}
                            onClick={() => setSelectedImage(index)}
                            aria-label={`View room image ${index + 1}`}
                        >

                            <img
                                src={image}
                                alt={`${room.name} - View ${index + 1}`}
                                loading="lazy"
                            />

                            <span className="gallery-image-overlay">
                                <Images size={22} />
                            </span>

                        </button>

                    ))}

                </div>

                <p className="gallery-caption">
                    Discover the details that make every stay special.
                </p>

            </section>


            {/* IMAGE LIGHTBOX */}

            {selectedImage !== null && (

<<<<<<< HEAD
                <RoomLightbox
                    gallery={gallery}
                    name={room.name}
                    initialSlide={selectedImage}
                    onClose={() => setSelectedImage(null)}
                />
            )}

            {/* PRICING SECTION */}

            <section id="room-rates" className="room-pricing-section section-pad">

                <div className="room-pricing-heading reveal">
=======
                <div
                    className="gallery-lightbox"
                    onClick={() => setSelectedImage(null)}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Room image gallery"
                >

                    <button
                        type="button"
                        className="lightbox-close"
                        onClick={() => setSelectedImage(null)}
                        aria-label="Close gallery"
                    >
                        <X size={26} />
                    </button>


                    <button
                        type="button"
                        className="lightbox-arrow lightbox-prev"
                        onClick={(event) => {
                            event.stopPropagation();
                            showPreviousImage();
                        }}
                        aria-label="Previous image"
                    >
                        <ChevronLeft size={30} />
                    </button>


                    <div
                        className="lightbox-content"
                        onClick={(event) => event.stopPropagation()}
                    >

                        <img
                            src={gallery[selectedImage]}
                            alt={`${room.name} - View ${selectedImage + 1}`}
                        />

                        <div className="lightbox-caption">

                            <span>{room.name}</span>

                            <span>
                                {selectedImage + 1} / {gallery.length}
                            </span>

                        </div>

                    </div>


                    <button
                        type="button"
                        className="lightbox-arrow lightbox-next"
                        onClick={(event) => {
                            event.stopPropagation();
                            showNextImage();
                        }}
                        aria-label="Next image"
                    >
                        <ChevronRight size={30} />
                    </button>

                </div>

            )}


            {/* PRICING SECTION */}

            <section className="room-pricing-section section-pad">

                <div className="room-pricing-heading">
>>>>>>> c93df29ea9e7a668be080690cde377753713c322

                    <p className="eyebrow">
                        Your stay, your way
                    </p>

                    <h2>
                        Choose your
                        <br />
                        <em>perfect stay.</em>
                    </h2>

                    <p>
                        Select the number of guests to see your
                        room price per night.
                    </p>

                </div>


                <div className="room-pricing-card">

                    <div className="pricing-card-top">

                        <div>
                            <p className="eyebrow">
                                {room.name}
                            </p>

                            <h3>Room accommodation</h3>
                        </div>

                        <BedDouble size={28} />

                    </div>


                    {/* BASE PRICES */}

                    <div className="pricing-options">

                        <div className="pricing-option">
                            <span>Single Occupancy</span>

                            <strong>
                                ₹{room.pricing.single.toLocaleString('en-IN')}
                            </strong>

                            <small>1 Guest / Night</small>
                        </div>

                        <div className="pricing-option">
                            <span>Double Occupancy</span>

                            <strong>
                                ₹{room.pricing.double.toLocaleString('en-IN')}
                            </strong>

                            <small>2 Guests / Night</small>
                        </div>

                        <div className="pricing-option">
                            <span>Extra Person</span>

                            <strong>
                                +₹{room.pricing.extraPerson.toLocaleString('en-IN')}
                            </strong>

                            <small>Per additional guest</small>
                        </div>

                    </div>


                    {/* GUEST SELECTOR */}

                    <div className="guest-selector">

                        <label htmlFor="room-guests">
                            Number of Guests
                        </label>

                        <select
                            id="room-guests"
                            value={guests}
                            onChange={(event) =>
                                setGuests(Number(event.target.value))
                            }
                        >

                            {Array.from(
                                {
                                    length: Number(
                                        room.occupancy.match(/\d+/)?.[0] || 2
                                    )
                                },
                                (_, index) => index + 1
                            ).map((count) => (

                                <option
                                    key={count}
                                    value={count}
                                >
                                    {count} {count === 1 ? 'Guest' : 'Guests'}
                                </option>

                            ))}

                        </select>

                    </div>


                    {/* FINAL PRICE */}

                    <div className="calculated-price">

                        <div>
                            <span>Your stay total</span>

                            <small>
                                {guests} {guests === 1 ? 'Guest' : 'Guests'} · Per night
                            </small>
                        </div>

                        <strong>
                            ₹{totalPrice.toLocaleString('en-IN')}
                        </strong>

                    </div>


                    {extraGuests > 0 && (

                        <p className="extra-person-note">
                            Double occupancy + {extraGuests} extra
                            {extraGuests > 1 ? ' guests' : ' guest'} ×
                            ₹{room.pricing.extraPerson.toLocaleString('en-IN')}
                        </p>

                    )}


                    <button
                        className="button button--red pricing-book-button"
                        onClick={() => navigate('/book')}
                    >
                        Book Your Stay
                        <ArrowRight size={17} />
                    </button>

                    <p className="pricing-disclaimer">
                        Prices are per night. Applicable taxes
                        and additional charges, if any, will be
                        shown during booking.
                    </p>

                </div>

            </section>


            {/* AMENITIES SECTION */}

            <section className="room-amenities section-pad">

<<<<<<< HEAD
                <div className="room-section-heading reveal">
=======
                <div className="room-section-heading">
>>>>>>> c93df29ea9e7a668be080690cde377753713c322

                    <p className="eyebrow">
                        Designed around you
                    </p>

                    <h2>
                        Everything you need.
                        <br />
                        <em>Nothing you don't.</em>
                    </h2>

                </div>

                <div className="amenities-grid">

                    {room.amenities.map((amenity, index) => (

                        <div
                            className="amenity-item"
                            key={index}
                        >

                            {index === 0 ? (
                                <Wifi size={19} />
                            ) : (
                                <Check size={19} />
                            )}

                            <span>{amenity}</span>

                        </div>

                    ))}

                </div>

            </section>


            {/* ADDITIONAL ROOM INFORMATION */}

            <section className="room-additional-info section-pad">

<<<<<<< HEAD
                <div className="additional-info-content reveal">
=======
                <div className="additional-info-content">
>>>>>>> c93df29ea9e7a668be080690cde377753713c322

                    <p className="eyebrow">
                        Made for your comfort
                    </p>

                    <h2>
                        A stay that feels
                        <br />
                        <em>like your own.</em>
                    </h2>

                    <p>
                        {room.additionalInfo}
                    </p>

                    <div className="additional-info-points">

                        <span>
                            <CalendarDays size={17} />
                            Personalized hospitality
                        </span>

                        <span>
                            <Sparkles size={17} />
                            Thoughtful guest experiences
                        </span>

                    </div>

                </div>

            </section>


<<<<<<< HEAD
            <GuestExperiences demo roomImage={room.image} />

            <section className="room-note section-pad section-dark">

                <div className="room-note-inner reveal">
=======
            {/* ROOM NOTE SECTION */}

            <section className="room-note section-pad section-dark">

                <div className="room-note-inner">
>>>>>>> c93df29ea9e7a668be080690cde377753713c322

                    <p className="eyebrow">
                        A little extra
                    </p>

                    <h2>
                        Stay for the view.
                        <br />
                        <em>Return for the feeling.</em>
                    </h2>

                    <p>
                        Our hosts are here to tailor the room around you,
                        from a midnight snack to a sunrise breakfast in bed.
                    </p>

                    <button
                        className="button button--red"
                        onClick={() => navigate('/book')}
                    >
                        Make a Reservation
                        <ArrowRight size={17} />
                    </button>

                </div>

            </section>

<<<<<<< HEAD
        </div>
=======
        </>
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
    );
}

export default RoomPage;
