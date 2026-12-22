const DiningHours = () => {
    const hours = [
        {
            name: "Breakfast",
            time: "7:00 AM – 10:30 AM",
        },
        {
            name: "Lunch",
            time: "12:30 PM – 3:30 PM",
        },
        {
            name: "Dinner",
            time: "7:00 PM – 10:30 PM",
        },
    ];

    return (
        <section className="dining-hours">
            <div className="dining-hours-heading">
                <span>PLAN YOUR VISIT</span>
                <h2>Dining Hours</h2>
                <p>
                    Join us for memorable dining experiences throughout the day.
                </p>
            </div>

            <div className="dining-hours-list">
                {hours.map((item) => (
                    <div className="dining-hours-item" key={item.name}>
                        <h3>{item.name}</h3>
                        <span>{item.time}</span>
                    </div>
                ))}
            </div>

            <p className="dining-hours-note">
                Timings may vary on special occasions and holidays.
            </p>
        </section>
    );
};

export default DiningHours;