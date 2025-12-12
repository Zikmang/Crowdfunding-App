

function Reward({title, pledge, text, left}) {
    const isOutOfStock = left === 0;
    

    return(
        <div className={`reward-card ${isOutOfStock ? 'out-of-stock' : ''}`}>
            <div className="reward-header">
                <h2>{title}</h2>
                <span className="pledge-text">Pledge ${pledge} or more</span>
            </div>
            <p>{text}</p>
            <div className="reward-footer">
                <div className="items-left">
                    <span className="big-number">{left}</span>
                    <span className="small-text">left</span>
                </div>
                <button 
                    className={`btn ${isOutOfStock ? 'btn-disabled': 'btn-primary'}`}
                    disabled={isOutOfStock}
                >
                    {isOutOfStock ? 'Out of stock' : 'Select Reward'}
                </button>
            </div>
        </div>
    )


}


export default Reward;