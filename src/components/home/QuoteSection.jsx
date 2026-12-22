<<<<<<< HEAD
import { bedroom, lobby, suite, room, entrance, mobilePhoto } from './photoSources';
import { useCarousel } from '../common/useCarousel';

const reflections = [
    [bedroom, 'The finest luxury is feeling completely at ease, wherever you are.'],
    [lobby, 'A warm welcome turns a new place into somewhere you belong.'],
    [suite, 'Long after the journey, we remember the little kindnesses.'],
    [room, 'Sometimes the best part of a full day is an evening with no plans.'],
    [entrance, 'The kind of place that makes a city feel like home.', 'Cond\u00e9 Nast Traveller'],
];

function QuoteSection() {
    const { container, slide, select, playback, paused } = useCarousel(reflections.length);
    return (
        <section className="reflections" ref={container} aria-label="Reflections on hospitality"
            aria-roledescription="carousel">
            <div className="reflection-stack" aria-live={paused ? 'polite' : 'off'}>
                {reflections.map(([src, quote, credit], index) => (
                    <figure key={src} aria-hidden={index !== slide}>
                        <picture>
                            <source media="(max-width: 540px)" srcSet={mobilePhoto(src)} />
                            <img src={src} alt="" loading="lazy" decoding="async" />
                        </picture>
                        <blockquote>&ldquo;{quote}&rdquo;</blockquote>
                        {credit && <figcaption>{credit}</figcaption>}
                    </figure>
                ))}
            </div>
            <div className="reflection-controls">
                <div>
                    {reflections.map(([src], index) => (
                        <button key={src} aria-label={'Show quote ' + (index + 1)}
                            aria-current={index === slide} onClick={() => select(index)} />
                    ))}
                </div>
                {playback}
            </div>
=======

function QuoteSection() {
    return (
        <section className="quote-section section-pad">

            <div className="quote-mark">
                “
            </div>

            <blockquote className="reveal">
                The kind of place that makes a city feel like home.
            </blockquote>

            <div className="quote-line">

                <span />

                <p>
                    — Condé Nast Traveller
                </p>

                <span />

            </div>

>>>>>>> c93df29ea9e7a668be080690cde377753713c322
        </section>
    );
}

export default QuoteSection;
