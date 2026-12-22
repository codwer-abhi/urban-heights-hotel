
import { ArrowRight } from 'lucide-react';

function Intro({ navigate }) {
    return (
<<<<<<< HEAD
        <section id="arrival" className="intro section-pad">
=======
        <section className="intro section-pad">
>>>>>>> c93df29ea9e7a668be080690cde377753713c322

            <div className="section-kicker reveal">
                <span>01</span>
                <i />
            </div>

            <div className="intro-grid">

                <div className="reveal">

                    <p className="eyebrow">
                        The art of arrival
                    </p>

                    <h2>
                        Stay somewhere
                        <br />
                        <em>worth remembering.</em>
                    </h2>

                </div>

                <div className="intro-copy reveal">

                    <p>
                        From the first pour of chai to the last
<<<<<<< HEAD
                        light over the skyline, Urban Heights
=======
                        light over the skyline, Grand Meridian
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                        is shaped around the moments that make
                        a journey yours.
                    </p>

                    <button
                        className="text-link"
                        onClick={() => navigate('/story')}
                    >
                        Meet the house
                        <ArrowRight size={17} />
                    </button>

                </div>

            </div>

        </section>
    );
}

export default Intro;
