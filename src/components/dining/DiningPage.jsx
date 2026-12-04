import PageIntro from "../common/PageIntro";
import DiningCard from "./DiningCard";
import DiningHours from "./DiningHours";
import "./Dining.css";
import { diningExperiences } from "../../data/hotelData";

const DiningPage = ({ navigate }) => {
    return (
        <main className="dining-page">

            <PageIntro
                eyebrow="CULINARY EXPERIENCES"
                title="A Taste of Something Special"
                description="Discover thoughtfully prepared cuisine, warm hospitality, and memorable dining experiences at The Grand Meridian."
            />

            <section className="dining-experiences">
                <div className="dining-section-heading">
                    <span>OUR RESTAURANTS</span>
                    <h2>Discover Our Dining</h2>
                    <p>
                        Every meal is an opportunity to slow down, connect,
                        and enjoy something wonderful.
                    </p>
                </div>

                <div className="dining-card-list">
                    {diningExperiences.map((dining, index) => (
                        <DiningCard
                            key={dining.id || dining.name}
                            dining={dining}
                            index={index}
                            navigate={navigate}
                        />
                    ))}
                </div>
            </section>

            <DiningHours />

        </main>
    );
};

export default DiningPage;