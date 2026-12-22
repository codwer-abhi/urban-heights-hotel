import HotelLocation from './HotelLocation';
import GuestExperiences from './GuestExperiences';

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

            <HotelLocation />

            <GuestExperiences />
        </>
    );
}

export default HomePage;
