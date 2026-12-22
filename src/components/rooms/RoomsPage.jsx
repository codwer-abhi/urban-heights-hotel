import bedroom from '../../public/web/bedroom.jpg';

import PageIntro from '../common/PageIntro';

import RoomCard from './RoomCard';
import RoomAmenities from './RoomAmenities';

import { rooms } from '../../data/hotelData';

function RoomsPage({ navigate }) {
    return (
        <PageIntro
            eyebrow="The residences"
            title={
                <>
                    Rooms made for
                    <br />
                    <em>the unhurried.</em>
                </>
            }
            intro="Every room is a composition of warm materials, quiet light and views that remind you where you are."
            backgroundImage={bedroom}
            caption="Designed for comfort"
        >

            {/* Available Rooms */}

            <section className="section-pad section-dark rooms-page-grid">

                {rooms.map((room, index) => (
                    <RoomCard
                        key={room.id}
                        room={room}
                        index={index}
                        navigate={navigate}
                    />
                ))}

            </section>

            {/* Room Amenities */}

            <RoomAmenities />

        </PageIntro>
    );
}

export default RoomsPage;
