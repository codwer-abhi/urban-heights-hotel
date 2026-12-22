import { useRef, useState } from 'react';
import { ArrowUpRight, Expand, MapPin, Navigation, X } from 'lucide-react';
import { hotelDirections, hotelEmbed, hotelListing } from '../../data/location';
import entrance from '../../public/web/hotelfront-small.jpg';
import './HotelLocation.css';

function HotelMap({ expanded = false }) {
    return (
        <iframe
            title={expanded ? 'Expanded map of Urban Heights Hotel in Lucknow' : 'Urban Heights Hotel location in Lucknow'}
            src={hotelEmbed}
            loading={expanded ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
        />
    );
}

function MapLinks({ expanded = false }) {
    return (
        <div className="location-links">
            <a href={hotelDirections} target="_blank" rel="noopener noreferrer">
                <Navigation size={16} /> Get Directions
            </a>
            <a href={hotelListing} target="_blank" rel="noopener noreferrer">
                {expanded ? 'Open in Google Maps' : 'View on Google Maps'} <ArrowUpRight size={17} />
            </a>
        </div>
    );
}

export default function HotelLocation() {
    const dialog = useRef(null);
    const [expanded, setExpanded] = useState(false);

    function explore() {
        setExpanded(true);
        dialog.current.showModal();
    }

    return (
        <section className="hotel-location section-pad" aria-labelledby="location-title">
            <header className="reveal">
                <div>
                    <p className="eyebrow"><MapPin size={17} /> Lucknow, Uttar Pradesh</p>
                    <h2 id="location-title">Find Us &amp; <em>Explore Our Location</em></h2>
                </div>
                <p>Your comfortable stay begins with a convenient location. Find us easily and plan your visit to Urban Heights Hotel.</p>
            </header>

            <div className="location-panel">
                <div className="location-preview">
                    <HotelMap />
                    <button type="button" aria-haspopup="dialog" onClick={explore}>
                        <Expand size={16} /> Explore Location
                    </button>
                </div>
                <div className="location-card">
                    <div className="location-info">
                        <div className="location-identity">
                            <img src={entrance} alt="Urban Heights Hotel entrance" loading="lazy" />
                            <h3>Urban Heights Hotel</h3>
                        </div>
                        <address>
                            E-2/23, Sector H, LDA Colony<br />
                            Kanpur Road, near Ashiyana<br />
                            Lucknow, Uttar Pradesh 226012, India
                        </address>
                        <MapLinks />
                    </div>
                </div>
            </div>

            <dialog className="location-dialog" ref={dialog} aria-labelledby="map-dialog-title"
                onClose={() => setExpanded(false)}>
                <header>
                    <h3 id="map-dialog-title">Urban Heights Hotel</h3>
                    <button type="button" aria-label="Close location map" onClick={() => dialog.current.close()}>
                        <X size={22} />
                    </button>
                </header>
                {expanded && <HotelMap expanded />}
                <MapLinks expanded />
            </dialog>
        </section>
    );
}
