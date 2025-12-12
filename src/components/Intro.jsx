import { useState } from 'react';
import logo from '../assets/images/logo-mastercraft.svg';
import bookmarkIcon from '../assets/images/icon-bookmark.svg';
import '../App.css';

function Intro({openModal}) {
    const [bookMark, setBookMark] = useState(false);
    
    function handleBookMark(){
        setBookMark(!bookMark)
    }
    return(
        <section className='card intro-card'>
            <img src={logo} alt="" />
            <h1>Mastercraft Bamboo Monitor Riser</h1>
            <p className='description'>A beautiful & handcrafted stand to reduce neck and eye strain.</p>
            <div className='cta-group'>
                <button className='btn btn-primary' onClick={openModal}>
                    Back this project
                </button>

                <button className={`btn btn-bookmark ${bookMark ? 'active' : ''}`} onClick={handleBookMark}>
                    <img src={bookmarkIcon} alt="" />
                    <span>{bookMark ? 'Bookmarked' : 'Bookmark'}</span>
                </button>
            </div>
        </section>
    )
}

export default Intro;