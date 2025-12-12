import { useState } from "react";
import closeModalIcon from "../assets/images/icon-close-modal.svg";

function Modal({ isOpen, onClose, pledged, stock }) {
    const [selected, setSelected] = useState(null);
    const [pledgeAmount, setPledgeAmount] = useState("");

    const minPrice = 25;

    const inValid = Number(pledgeAmount) < minPrice || pledgeAmount === "";

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-card">
                <div className="modal">
                    <div className="modal-header">
                        <h2>Back this project</h2>
                        <img
                            src={closeModalIcon}
                            alt="Close Modal"
                            onClick={onClose}
                            className="close-icon"
                        />
                    </div>

                    <p className="pledge">
                        Want to support us in bringing Mastercraft Bamboo Monitor Riser out in the world?
                    </p>

                    <div className="pledge-list">

                        <div className={`pledge-option ${selected === 1 ? "active" : ""}`}>
                            <label className="pledge-header">
                                <input
                                    type="radio"
                                    name="pledge"
                                    onChange={() => setSelected(1)}
                                    checked={selected === 1}
                                />
                                <div className="pledge-title">Pledge with no reward</div>
                            </label>

                            <p className="pledge-desc">
                                Choose to support us without a reward if you simply believe in our project.
                                As a backer, you will be signed up to receive product updates via email.
                            </p>
                            <div className="pledge-footer">
                                <span></span>
                                <button 
                                className="continue-btn"
                                onClick={() => pledged(0)} 
                                >
                                    Continue
                                </button>
                            </div>
                            
                        </div>
                        <div className={`pledge-option ${selected === 2 ? "active" : ""}`}>
                            <label className="pledge-header">
                                <input
                                    type="radio"
                                    name="pledge"
                                    onChange={() => {
                                        setSelected(2);
                                        setPledgeAmount(25);
                                    }}
                                    checked={selected === 2}
                                />
                                <div>
                                    <div className="pledge-title">
                                        Bamboo Stand <span className="pledge-min">Pledge $25 or more</span>
                                    </div>
                                    
                                    <div className="pledge-left"><strong>{stock.bamboo}</strong> left</div>
                                </div>
                            </label>
                                <p className="pledge-desc">
                                        You get an ergonomic stand made of natural bamboo. You’ll be added to a special Backer member list.
                                </p>

                            {selected === 2 && (
                                <div className="pledge-footer">
                                    <p>Enter your pledge</p>

                                    <div className="pledge-input-row">
                                        <div className="pledge-input">
                                            <span>$</span>
                                            <input
                                                type="number"
                                                min="25"
                                                value={pledgeAmount}
                                                onChange={(e) => setPledgeAmount(e.target.value)}
                                            />
                                        </div>
                                        <button 
                                            className="continue-btn" 
                                            onClick={() => pledged(pledgeAmount, 'bamboo')} 
                                            disabled={inValid}
                                            style={{opacity: inValid ? 0.5: 1, cursor: inValid ? 'not-allowed': 'pointer'}}
                                            >Continue</button>
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className={`pledge-option ${selected === 3 ? "active" : ""}`}>
                            <label className="pledge-header">
                                <input
                                    type="radio"
                                    name="pledge"
                                    onChange={() => {
                                        setSelected(3);
                                        setPledgeAmount(75);
                                    }}
                                    checked={selected === 3}
                                />
                                <div>
                                    <div className="pledge-title">
                                        Black Edition Stand <span className="pledge-min">Pledge $75 or more</span>
                                    </div>
                                    
                                    <div className="pledge-left"><strong>{stock.black}</strong> left</div>
                                </div>
                            </label>
                            <p className="pledge-desc">
                                You get a Black Special Edition computer stand and a personal thank you. Shipping is included.
                            </p>

                            {selected === 3 && (
                                <div className="pledge-footer">
                                    <p>Enter your pledge</p>

                                    <div className="pledge-input-row">
                                        <div className="pledge-input">
                                            <span>$</span>
                                            <input
                                                type="number"
                                                min="75"
                                                value={pledgeAmount}
                                                onChange={(e) => setPledgeAmount(e.target.value)}
                                            />
                                        </div>
                                        <button 
                                        className="continue-btn" 
                                        onClick={() => pledged(pledgeAmount, 'black')}
                                        disabled = {inValid}
                                        style={{opacity: inValid ? 0.5: 1, cursor: inValid ? 'not-allowed': 'pointer'}}
                                        >Continue</button>
                                    </div>
                                </div>
                            )}
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default Modal;
