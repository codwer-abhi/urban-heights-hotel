import "./Story.css";
import PageIntro from "../common/PageIntro";
import exterior from "../../public/images/hotelfront.png";
import img from "../../public/web/story1.jpg"
import img1 from "../../public/web/story2.jpg"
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
            <PageIntro backgroundImage={exterior} caption="A place to belong"
                eyebrow="OUR STORY"
                title={<>The Story Behind<br /><em>The Experience</em></>}
                description="Every memorable destination begins with a vision. Discover the values and inspiration behind Urban Heights."
            />

            {/* STORY INTRO */}
            <section className="story-intro-section">

                <div className="story-intro-content reveal">
                    <span className="story-eyebrow">WHERE IT ALL BEGINS</span>

                    <h2>
                        A Vision Built Around
                        <br />
                        <em>Hospitality</em>
                    </h2>

                    <p>
                        Urban Heights represents a simple belief:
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

                <div className="story-intro-image reveal">
                    <img
                        src={img}
                        alt="Seating alcove at Urban Heights"
                    />
                    <span className="photo-note">01 / A quiet welcome</span>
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

                <p>Urban Heights</p>
            </section>

            {/* OUR JOURNEY */}
            <section className="story-journey-section">

                <div className="story-section-heading reveal">
                    <span className="story-eyebrow">THE JOURNEY</span>

                    <h2>Built on a Passion for Hospitality</h2>

                    <p>
                        Our journey continues with a commitment to making
                        every guest experience better, warmer and more memorable.
                    </p>
                </div>

                <div className="story-journey-content">
                    <div className="story-journey-image reveal">
                        <img
                            src={img1}
                            alt="Hotel architecture and design"
                            loading="lazy"
                        />
                        <span className="photo-note">02 / Inside Urban Heights</span>
                    </div>

                    <div className="story-journey-text reveal">
                        <span className="story-eyebrow">OUR CONTINUING JOURNEY</span>

                        <h3>Creating Experiences That Matter</h3>

                        <p>
                            Hospitality is an ongoing journey of learning,
                            improving and understanding what matters most
                            to our guests.
                        </p>

                        <p>
                            At Urban Heights, we continue to focus on
                            creating welcoming spaces, providing attentive
                            service and making every visit worth remembering.
                        </p>
                    </div>
                </div>

            </section>

            {/* MISSION AND VISION */}
            <section className="story-mission-section">

                <div className="story-mission-card reveal">
                    <span className="story-eyebrow">OUR MISSION</span>

                    <h2>To Make Every Stay Meaningful</h2>

                    <p>
                        To provide a welcoming environment where comfort,
                        quality and thoughtful hospitality come together
                        to create memorable guest experiences.
                    </p>
                </div>

                <div className="story-mission-card reveal">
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

                <div className="story-section-heading reveal">
                    <span className="story-eyebrow">WHAT WE STAND FOR</span>

                    <h2>Our Core Values</h2>

                    <p>
                        The principles that guide the way we welcome
                        and care for every guest.
                    </p>
                </div>

                <div className="story-values-grid">
                    {values.map((item) => (
                        <article className="story-value-card reveal" key={item.number}>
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
                    of Urban Heights.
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
