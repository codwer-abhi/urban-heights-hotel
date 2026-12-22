import PageIntro from "../common/PageIntro";
import DiningCard from "./DiningCard";
import DiningHours from "./DiningHours";
import "./Dining.css";
import { diningExperiences } from "../../data/hotelData";

const DiningPage = ({ navigate }) => {
    const venues = diningExperiences.filter(item => item.name && item.image);
    return (
        <main className="dining-page">

            <PageIntro
                eyebrow="CULINARY EXPERIENCES"
                title="A Taste of Something Special"
                description="Discover thoughtfully prepared cuisine, warm hospitality, and memorable dining experiences at Urban Heights."
            />

            <section className="dining-experiences">
                <div className="dining-section-heading">
                    <span>AT URBAN HEIGHTS</span>
                    <h2>Discover Our Dining</h2>
                    <p>
                        Every meal is an opportunity to slow down, connect,
                        and enjoy something wonderful.
                    </p>
                </div>

                <div className="dining-card-list">
                    {venues.map((dining, index) => (
                        <DiningCard
                            key={dining.id || dining.name}
                            dining={dining}
                            index={index}
                            navigate={navigate}
                        />
                    ))}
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
                </div>
            </section>

            <DiningHours />

        </main>
    );
};

export default DiningPage;