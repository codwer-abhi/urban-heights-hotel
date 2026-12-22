const DiningCard = ({ dining, index = 0, navigate }) => {
    return (
        <article className={`dining-card ${index % 2 !== 0 ? "reverse" : ""}`}>
            <div className="dining-card-image">
                <img
                    src={dining.image}
                    alt={dining.name}
                    loading="lazy"
                />
            </div>

            <div className="dining-card-content">
                <span className="dining-card-label">
                    {dining.category || "Dining Experience"}
                </span>

                <h2>{dining.name}</h2>

                <p>{dining.description}</p>

                {dining.cuisine && (
                    <div className="dining-card-detail">
                        <span>Cuisine</span>
                        <strong>{dining.cuisine}</strong>
                    </div>
                )}

                {dining.location && (
                    <div className="dining-card-detail">
                        <span>Location</span>
                        <strong>{dining.location}</strong>
                    </div>
                )}

                <button
                    className="dining-explore-btn"
                    onClick={() => navigate?.("/book")}
                >
                    Reserve a Table <span>↗</span>
                </button>
            </div>
        </article>
    );
};

export default DiningCard;