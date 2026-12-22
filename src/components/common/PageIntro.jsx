import img from "../../public/web/story.jpg"
function PageIntro({
    eyebrow,
    title,
    description,
    intro = description,
    caption,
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
                    ), url("${backgroundImage || img}")`
                }}
            >
                <div className="page-intro-content reveal">
                    <p className="eyebrow">{eyebrow}</p>
                    <h1>{title}</h1>
                    <p>{intro}</p>
                </div>

                <span className="page-intro-index">
                    {caption || 'Explore / 2026'}
                </span>
            </section>

            {children}
        </>
    );
}

export default PageIntro;