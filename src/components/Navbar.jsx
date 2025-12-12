import { useState } from 'react';
import logo from '../assets/images/logo.svg';
import hamburger from '../assets/images/icon-hamburger.svg';
import closeMenu from '../assets/images/icon-close-modal.svg'


function Navbar() {
const [menuOpen, setMenuOpen] = useState(false);

    return(
        <nav className="nav-bar">
            <img src={logo} alt="" />

            <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
                <img src={menuOpen ? closeMenu: hamburger} alt="menu" />
            </div>
            <ul className={`nav-links ${menuOpen ? 'open' : ''}`} >
                <li>About</li>
                <li>Discover</li>
                <li>Get Started</li>
            </ul>

            {menuOpen && <div className='menu-overlay'></div> }
        </nav>
    )
}

export default Navbar