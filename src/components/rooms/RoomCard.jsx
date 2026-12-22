
<<<<<<< HEAD
import { ArrowRight, Coffee, Wifi, Shield } from 'lucide-react';
=======
import { ArrowRight } from 'lucide-react';
>>>>>>> c93df29ea9e7a668be080690cde377753713c322

function RoomCard({ room, index, navigate }) {
    return (
        <article
            className="room-card reveal"
            style={{ transitionDelay: `${index * 90}ms` }}
        >
            <button
                className={`room-visual ${room.scene}`}
                onClick={() => navigate(`/rooms/${room.id}`)}
                aria-label={`View ${room.name}`}
            >
                <img
<<<<<<< HEAD
                    src={room.image} loading="lazy"
=======
                    src={room.image}
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                    alt={room.name}
                    className="room-image"
                />


<<<<<<< HEAD
                <span className="photo-note">{index === 0 ? 'Your private retreat' : 'Space to unwind'}</span>
=======
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                <span className="visual-arrow">
                    <ArrowRight
                        size={17}
                        style={{ transform: 'rotate(-45deg)' }}
                    />
                </span>
            </button>

            <div className="room-card-body">
                <p className="eyebrow">{room.meta}</p>

                <h3>{room.name}</h3>

                <p>{room.short}</p>

<<<<<<< HEAD
                <div className="room-facts">
                    <span><Coffee size={16} />{room.amenities[3]}</span>
                    <span><Shield size={16} />{room.amenities[4]}</span>
                    <span><Wifi size={16} />{room.amenities[0]}</span>
                </div>

=======
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                <div className="card-bottom">
                    <span>
                        From <strong>{room.rate}</strong> / night
                    </span>

                    <button onClick={() => navigate(`/rooms/${room.id}`)}>
                        View details <ArrowRight size={15} />
                    </button>
                </div>
<<<<<<< HEAD
                <button className="button button--red" onClick={() => navigate('/book')}>
                    Book your stay <ArrowRight size={16} />
                </button>
=======
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
            </div>
        </article>
    );
}

export default RoomCard;
