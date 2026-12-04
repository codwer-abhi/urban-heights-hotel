
import { ArrowRight } from 'lucide-react';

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
                    src={room.image}
                    alt={room.name}
                    className="room-image"
                />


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

                <div className="card-bottom">
                    <span>
                        From <strong>{room.rate}</strong> / night
                    </span>

                    <button onClick={() => navigate(`/rooms/${room.id}`)}>
                        View details <ArrowRight size={15} />
                    </button>
                </div>
            </div>
        </article>
    );
}

export default RoomCard;
