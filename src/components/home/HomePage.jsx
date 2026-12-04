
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
        </>
    );
}

export default HomePage;
