import PageIntro from "../common/PageIntro";
import DiningCard from "./DiningCard";
import DiningHours from "./DiningHours";
import "./Dining.css";
import { diningExperiences } from "../../data/hotelData";

const DiningPage = ({ navigate }) => {
<<<<<<< HEAD
    const venues = diningExperiences.filter(item => item.name && item.image);
=======
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
    return (
        <main className="dining-page">

            <PageIntro
                eyebrow="CULINARY EXPERIENCES"
                title="A Taste of Something Special"
<<<<<<< HEAD
                description="Discover thoughtfully prepared cuisine, warm hospitality, and memorable dining experiences at Urban Heights."
=======
                description="Discover thoughtfully prepared cuisine, warm hospitality, and memorable dining experiences at The Grand Meridian."
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
            />

            <section className="dining-experiences">
                <div className="dining-section-heading">
<<<<<<< HEAD
                    <span>AT URBAN HEIGHTS</span>
=======
                    <span>OUR RESTAURANTS</span>
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                    <h2>Discover Our Dining</h2>
                    <p>
                        Every meal is an opportunity to slow down, connect,
                        and enjoy something wonderful.
                    </p>
                </div>

                <div className="dining-card-list">
<<<<<<< HEAD
                    {venues.map((dining, index) => (
=======
                    {diningExperiences.map((dining, index) => (
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                        <DiningCard
                            key={dining.id || dining.name}
                            dining={dining}
                            index={index}
                            navigate={navigate}
                        />
                    ))}
<<<<<<< HEAD
                    {!venues.length && (
                        <div className="dining-enquiry">
                            <h2>Dining enquiries</h2>
                            <p>For menus, table reservations and current hours, call the hotel.</p>
                            <a href="tel:+917524877768">+91 7524877768</a>
                            <button className="button button--red" onClick={() => navigate('/book')}>
                                Book your stay
                            </button>
                        </div>
                    )}
=======
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                </div>
            </section>

            <DiningHours />

        </main>
    );
};

export default DiningPage;