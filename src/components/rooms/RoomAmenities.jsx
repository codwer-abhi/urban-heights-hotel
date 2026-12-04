
import { Sparkles, Star, Check } from 'lucide-react';

const amenities = [
    {
        title: 'The welcome',
        copy: 'A chilled towel, a fragrant pour and a room ready before you arrive.',
        Icon: Sparkles,
    },
    {
        title: 'The sleep',
        copy: 'Egyptian cotton, pillow menus and blackout calm when you need it.',
        Icon: Star,
    },
    {
        title: 'The ease',
        copy: '24-hour hosts, considered transfers and everything in its right place.',
        Icon: Check,
    },
];

function RoomAmenities() {
    return (
        <section className="amenities section-pad">

            <div className="section-heading reveal">
                <div>
                    <p className="eyebrow">
                        Included in every stay
                    </p>

                    <h2>
                        The details
                        <br />
                        <em>make the difference.</em>
                    </h2>
                </div>
            </div>

            <div className="amenity-grid">

                {amenities.map(({ title, copy, Icon }) => (
                    <div className="amenity reveal" key={title}>

                        <Icon size={20} />

                        <h3>{title}</h3>

                        <p>{copy}</p>

                    </div>
                ))}

            </div>

        </section>
    );
}

export default RoomAmenities;
