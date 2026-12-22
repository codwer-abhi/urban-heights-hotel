<<<<<<< HEAD
import img from "../../public/web/story.jpg"
function PageIntro({
    eyebrow,
    title,
    description,
    intro = description,
    caption,
=======
import img from "../../public/images/story.JPG"
function PageIntro({
    eyebrow,
    title,
    intro,
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
    scene,
    backgroundImage,
    children
}) {
    return (
        <>
            <section
                className={`page-intro ${scene || ""}`}
                style={{
                    backgroundImage: `linear-gradient(
                        rgba(25, 20, 16, 0.55),
                        rgba(25, 20, 16, 0.55)
<<<<<<< HEAD
                    ), url("${backgroundImage || img}")`
=======
                    ), url("${img}")`
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                }}
            >
                <div className="page-intro-content reveal">
                    <p className="eyebrow">{eyebrow}</p>
                    <h1>{title}</h1>
                    <p>{intro}</p>
                </div>

                <span className="page-intro-index">
<<<<<<< HEAD
                    {caption || 'Explore / 2026'}
=======
                    Explore / 2026
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
                </span>
            </section>

            {children}
        </>
    );
}

export default PageIntro;