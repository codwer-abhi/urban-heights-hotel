<<<<<<< HEAD
import HotelLocation from './HotelLocation';
import GuestExperiences from './GuestExperiences';
=======
>>>>>>> c93df29ea9e7a668be080690cde377753713c322

import Hero from './Hero';
import Intro from './Intro';
import RoomPreview from './RoomPreview';
import ExperienceStrip from './ExperienceStrip';
import QuoteSection from './QuoteSection';

function HomePage({ navigate }) {
    return (
        <>
            <Hero navigate={navigate} />

            <Intro navigate={navigate} />

            <RoomPreview navigate={navigate} />

            <ExperienceStrip navigate={navigate} />

            <QuoteSection />
<<<<<<< HEAD

            <HotelLocation />

            <GuestExperiences />
=======
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
        </>
    );
}

export default HomePage;
