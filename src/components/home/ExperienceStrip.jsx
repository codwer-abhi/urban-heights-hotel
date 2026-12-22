
import { ArrowRight } from 'lucide-react';
<<<<<<< HEAD
import img from  "../../public/web/reception.jpg"
=======
import img from  "../../public/images/reception.JPG"
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
function ExperienceStrip({ navigate }) {
    return (
        <section className="experience-strip section-pad">

            <div className="experience-visual ">

                <img
                    src={img}
                    alt="Welcome to Urban Heights Hotel"
                    className="experience-image"
                />

                <div className="scene-label">
                    Welcome to Urban Heights
                </div>

            </div>

            <div className="experience-copy reveal">

                <p className="eyebrow">
                    An elevated way to stay
                </p>

                <h2>
                    Welcome to
                    <br />
                    <em>Urban Heights.</em>
                </h2>

                <p>
                    Discover a place where contemporary elegance
                    meets warm Indian hospitality. From thoughtfully
                    designed spaces to personalised experiences,
                    every detail is created to make your stay
                    truly memorable.
                </p>

                <button
                    className="text-link"
                    onClick={() => navigate('/story')}
                >
                    Discover our hotel
                    <ArrowRight size={17} />
                </button>

            </div>

        </section>
    );
}

export default ExperienceStrip;
