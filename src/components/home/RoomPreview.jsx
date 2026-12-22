
import { ArrowRight } from 'lucide-react';

import RoomCard from '../rooms/RoomCard';
import { rooms } from '../../data/hotelData';

function RoomPreview({ navigate }) {
    return (
        <section className="rooms-preview section-pad section-dark">

            <div className="section-heading reveal">

                <div>

                    <p className="eyebrow">
                        Rest, beautifully
                    </p>

                    <h2>
                        Rooms with a <em>point of view.</em>
                    </h2>

                </div>

                <button
                    className="outline-link"
                    onClick={() => navigate('/rooms')}
                >
                    View all rooms
                    <ArrowRight size={16} />
                </button>

            </div>

            <div className="room-grid">

                {rooms.map((room, index) => (
                    <RoomCard
                        key={room.id}
                        room={room}
                        index={index}
                        navigate={navigate}
                    />
                ))}

            </div>

        </section>
    );
}

export default RoomPreview;
