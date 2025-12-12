import checkImg from '../assets/images/icon-check.svg';
import "../App.css"
import { useState } from 'react';

function Appreciation({onClose}) {
    const [isOpen, setIsOpen] = useState(true)
    const close = () => setIsOpen(false)
    return(
        <div className="modal-overlay">
            <div className="app-card">
                <img src={checkImg} alt="" />
                <h2>Thanks for your support!</h2>
                <p className='about-text'>
                    Your pledge brings us one step closer to sharing Mastercraft Bamboo Monitor Riser worldwide. You will get an email once campaign is completed.
                </p>
                <button className='continue-btn' onClick={onClose}>
                    Got it
                </button>
            </div>
        </div>
    )
}

export default Appreciation;