function Stats({stats}) {
    const backed = stats.totalBacked;
    const goal = 100000;
    const backers = stats.totalBackers;
    const daysLeft = stats.daysLeft;

    const progressPercentage = Math.min((backed / goal) * 100, 100);

    return(
        <section className="card stats-card">
            <div className="stats-row">
                <div className="stat-block">
                    <div className="stat-number">${backed.toLocaleString()}</div>
                    <div className="stat-label">of ${goal.toLocaleString()} backed</div>
                </div>

                <div className="divider"></div>

                <div className="stat-block">
                    <div className="stat-number">{backers.toLocaleString()}</div>
                    <div className="stat-label">total backers</div>
                </div>

                <div className="divider"></div>

                <div className="stat-block">
                    <div className="stat-number">{daysLeft.toLocaleString()}</div>
                    <div className="stat-label">days left</div>
                </div>
            </div>

            <div className="progress-bar-container">
                <div className="progress-bar-fill" style={{width: `${progressPercentage}%`}}></div>
            </div>
        </section>
    )
}

export default Stats;