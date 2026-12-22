
import PageIntro from "../common/PageIntro";
import "./About.css";
import img from "../../public/images/hotelfront.png"
<<<<<<< HEAD
import img1 from "../../public/web/exicutive.jpg"
import img2 from "../../public/web/delux.jpg"
import img3 from "../../public/web/reception.jpg"
=======
import img1 from "../../public/images/exicutive.JPG"
import img2 from "../../public/images/delux.JPG"
import img3 from "../../public/images/reception.JPG"
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
const AboutPage = ({ navigate }) => {
    const highlights = [
        {
            number: "01",
            title: "Thoughtful Hospitality",
            description:
                "We believe true hospitality begins with understanding every guest's needs and making every stay feel personal.",
        },
        {
            number: "02",
            title: "Comfort & Elegance",
            description:
                "From thoughtfully designed rooms to welcoming spaces, every detail is created to offer comfort and relaxation.",
        },
        {
            number: "03",
            title: "Memorable Experiences",
            description:
                "We bring together warm service, memorable dining and carefully curated experiences for every guest.",
        },
    ];

    const experiences = [
        {
            title: "Comfortable Rooms",
            description:
                "Relax in thoughtfully designed rooms that combine comfort, warmth and contemporary elegance.",
            image:
                img1,
        },
        {
            title: "Exceptional Dining",
            description:
                "Discover delightful culinary experiences prepared with care and attention to detail.",
            image:
                img2,
        },
        {
            title: "Personalised Service",
            description:
                "Our team is dedicated to making every moment of your stay comfortable and memorable.",
            image:
                img3,
        },
    ];

    return (
        <main className="about-page">

            {/* PAGE INTRO */}
<<<<<<< HEAD
            <PageIntro backgroundImage={img}
                eyebrow="ABOUT Urban Heights"
=======
            <PageIntro
                eyebrow="ABOUT THE GRAND MERIDIAN"
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                title="A Place Where Comfort Meets Elegance"
                description="Discover a welcoming destination where thoughtful hospitality, beautiful spaces and memorable experiences come together."
            />

            {/* ABOUT INTRODUCTION */}
            <section className="about-intro-section">
                <div className="about-intro-image">
                    <img
                        src={img}
<<<<<<< HEAD
                        alt="Urban Heights hotel"
=======
                        alt="The Grand Meridian hotel"
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                    />
                </div>

                <div className="about-intro-content">
                    <span className="about-eyebrow">WELCOME TO OUR WORLD</span>

                    <h2>
                        More Than Just
                        <br />
                        A Place to Stay
                    </h2>

                    <p>
<<<<<<< HEAD
                        At Urban Heights, we believe that a great hotel
=======
                        At The Grand Meridian, we believe that a great hotel
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                        experience is about much more than a comfortable room.
                        It is about the feeling of being welcomed, cared for
                        and appreciated.
                    </p>

                    <p>
                        Every corner of our property reflects our commitment
                        to comfort, thoughtful details and warm hospitality.
                        Whether you are travelling for business or leisure,
                        we aim to make your stay truly special.
                    </p>

                    <button
                        className="about-primary-btn"
                        onClick={() => navigate?.("/rooms")}
                    >
                        Explore Our Rooms <span>↗</span>
                    </button>
                </div>
            </section>

            {/* OUR PHILOSOPHY */}
            <section className="about-philosophy-section">
                <div className="about-section-heading">
                    <span className="about-eyebrow">WHAT DEFINES US</span>

                    <h2>Our Philosophy</h2>

                    <p>
                        The little things make the biggest difference.
                        Our approach to hospitality is built around care,
                        comfort and meaningful experiences.
                    </p>
                </div>

                <div className="about-highlights-grid">
                    {highlights.map((item) => (
                        <div className="about-highlight-card" key={item.number}>
                            <span className="about-highlight-number">
                                {item.number}
                            </span>

                            <h3>{item.title}</h3>

                            <p>{item.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* HOTEL EXPERIENCES */}
            <section className="about-experiences-section">
                <div className="about-section-heading">
                    <span className="about-eyebrow">DISCOVER THE EXPERIENCE</span>

                    <h2>Everything You Need for a Wonderful Stay</h2>

                    <p>
                        Explore the experiences that make every visit
<<<<<<< HEAD
                        to Urban Heights special.
=======
                        to The Grand Meridian special.
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                    </p>
                </div>

                <div className="about-experiences-grid">
                    {experiences.map((item) => (
                        <article className="about-experience-card" key={item.title}>
                            <div className="about-experience-image">
                                <img src={item.image} alt={item.title} loading="lazy" />
                            </div>

                            <div className="about-experience-content">
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            {/* CALL TO ACTION */}
            <section className="about-cta-section">
                <span className="about-eyebrow">YOUR EXPERIENCE AWAITS</span>

                <h2>Make Your Next Stay Memorable</h2>

                <p>
                    We look forward to welcoming you and making your
                    time with us truly special.
                </p>

                <button
                    className="about-primary-btn"
                    onClick={() => navigate?.("/book")}
                >
                    Book Your Stay <span>↗</span>
                </button>
            </section>

        </main>
    );
};

export default AboutPage;
