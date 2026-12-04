import img from "../../public/images/story.JPG"
function PageIntro({
    eyebrow,
    title,
    intro,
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
                    ), url("${img}")`
                }}
            >
                <div className="page-intro-content reveal">
                    <p className="eyebrow">{eyebrow}</p>
                    <h1>{title}</h1>
                    <p>{intro}</p>
                </div>

                <span className="page-intro-index">
                    Explore / 2026
                </span>
            </section>

            {children}
        </>
    );
}

export default PageIntro;