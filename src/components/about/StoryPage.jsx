import "./Story.css";
import PageIntro from "../common/PageIntro";
<<<<<<< HEAD
import exterior from "../../public/images/hotelfront.png";
import img from "../../public/web/story1.jpg"
import img1 from "../../public/web/story2.jpg"
=======
import img from "../../public/images/story1.JPG"
import img1 from "../../public/images/story2.JPG"
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
const StoryPage = ({ navigate }) => {
    const values = [
        {
            number: "01",
            title: "Warmth",
            description:
                "Every guest deserves a genuine welcome and the feeling of being at home.",
        },
        {
            number: "02",
            title: "Quality",
            description:
                "We pay attention to the details that make every experience comfortable and special.",
        },
        {
            number: "03",
            title: "Care",
            description:
                "We believe thoughtful service and personal attention create lasting memories.",
        },
    ];

    return (
        <main className="story-page">

            {/* PAGE INTRO */}
<<<<<<< HEAD
            <PageIntro backgroundImage={exterior} caption="A place to belong"
                eyebrow="OUR STORY"
                title={<>The Story Behind<br /><em>The Experience</em></>}
                description="Every memorable destination begins with a vision. Discover the values and inspiration behind Urban Heights."
=======
            <PageIntro
                eyebrow="OUR STORY"
                title="The Story Behind The Experience"
                description="Every memorable destination begins with a vision. Discover the values and inspiration behind The Grand Meridian."
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
            />

            {/* STORY INTRO */}
            <section className="story-intro-section">

<<<<<<< HEAD
                <div className="story-intro-content reveal">
=======
                <div className="story-intro-content">
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                    <span className="story-eyebrow">WHERE IT ALL BEGINS</span>

                    <h2>
                        A Vision Built Around
                        <br />
<<<<<<< HEAD
                        <em>Hospitality</em>
                    </h2>

                    <p>
                        Urban Heights represents a simple belief:
=======
                        Hospitality
                    </h2>

                    <p>
                        The Grand Meridian represents a simple belief:
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                        hospitality should always feel personal, welcoming
                        and meaningful.
                    </p>

                    <p>
                        Our story is shaped by the desire to create a place
                        where guests can take a break from their everyday
                        routines, enjoy thoughtful comforts and feel genuinely
                        looked after.
                    </p>

                    <p>
                        From the atmosphere of our spaces to the service
                        we provide, every detail reflects this belief.
                    </p>
                </div>

<<<<<<< HEAD
                <div className="story-intro-image reveal">
                    <img
                        src={img}
                        alt="Seating alcove at Urban Heights"
                    />
                    <span className="photo-note">01 / A quiet welcome</span>
=======
                <div className="story-intro-image">
                    <img
                        src={img}
                        alt="Elegant hotel architecture"
                    />
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                </div>

            </section>

            {/* STORY QUOTE */}
            <section className="story-quote-section">
                <span className="story-eyebrow">OUR BELIEF</span>

                <h2>
                    "Hospitality is not just about welcoming guests.
                    It is about making them feel that they belong."
                </h2>

                <div className="story-quote-line"></div>

<<<<<<< HEAD
                <p>Urban Heights</p>
=======
                <p>THE GRAND MERIDIAN</p>
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
            </section>

            {/* OUR JOURNEY */}
            <section className="story-journey-section">

<<<<<<< HEAD
                <div className="story-section-heading reveal">
=======
                <div className="story-section-heading">
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                    <span className="story-eyebrow">THE JOURNEY</span>

                    <h2>Built on a Passion for Hospitality</h2>

                    <p>
                        Our journey continues with a commitment to making
                        every guest experience better, warmer and more memorable.
                    </p>
                </div>

                <div className="story-journey-content">
<<<<<<< HEAD
                    <div className="story-journey-image reveal">
=======
                    <div className="story-journey-image">
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                        <img
                            src={img1}
                            alt="Hotel architecture and design"
                            loading="lazy"
                        />
<<<<<<< HEAD
                        <span className="photo-note">02 / Inside Urban Heights</span>
                    </div>

                    <div className="story-journey-text reveal">
=======
                    </div>

                    <div className="story-journey-text">
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                        <span className="story-eyebrow">OUR CONTINUING JOURNEY</span>

                        <h3>Creating Experiences That Matter</h3>

                        <p>
                            Hospitality is an ongoing journey of learning,
                            improving and understanding what matters most
                            to our guests.
                        </p>

                        <p>
<<<<<<< HEAD
                            At Urban Heights, we continue to focus on
=======
                            At The Grand Meridian, we continue to focus on
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                            creating welcoming spaces, providing attentive
                            service and making every visit worth remembering.
                        </p>
                    </div>
                </div>

            </section>

            {/* MISSION AND VISION */}
            <section className="story-mission-section">

<<<<<<< HEAD
                <div className="story-mission-card reveal">
=======
                <div className="story-mission-card">
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                    <span className="story-eyebrow">OUR MISSION</span>

                    <h2>To Make Every Stay Meaningful</h2>

                    <p>
                        To provide a welcoming environment where comfort,
                        quality and thoughtful hospitality come together
                        to create memorable guest experiences.
                    </p>
                </div>

<<<<<<< HEAD
                <div className="story-mission-card reveal">
=======
                <div className="story-mission-card">
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                    <span className="story-eyebrow">OUR VISION</span>

                    <h2>Hospitality That Leaves a Lasting Impression</h2>

                    <p>
                        To build a reputation for genuine hospitality,
                        consistent service and experiences that guests
                        remember long after their stay.
                    </p>
                </div>

            </section>

            {/* OUR VALUES */}
            <section className="story-values-section">

<<<<<<< HEAD
                <div className="story-section-heading reveal">
=======
                <div className="story-section-heading">
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                    <span className="story-eyebrow">WHAT WE STAND FOR</span>

                    <h2>Our Core Values</h2>

                    <p>
                        The principles that guide the way we welcome
                        and care for every guest.
                    </p>
                </div>

                <div className="story-values-grid">
                    {values.map((item) => (
<<<<<<< HEAD
                        <article className="story-value-card reveal" key={item.number}>
=======
                        <article className="story-value-card" key={item.number}>
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                            <span>{item.number}</span>

                            <h3>{item.title}</h3>

                            <p>{item.description}</p>
                        </article>
                    ))}
                </div>

            </section>

            {/* FINAL CTA */}
            <section className="story-cta-section">
                <span className="story-eyebrow">BE A PART OF OUR STORY</span>

                <h2>We Look Forward to Welcoming You</h2>

                <p>
                    Experience the warmth, comfort and hospitality
<<<<<<< HEAD
                    of Urban Heights.
=======
                    of The Grand Meridian.
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                </p>

                <button
                    className="story-primary-btn"
                    onClick={() => navigate?.("/book")}
                >
                    Plan Your Stay <span>↗</span>
                </button>
            </section>

        </main>
    );
};

export default StoryPage;
