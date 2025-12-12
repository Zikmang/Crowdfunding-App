import Navbar from "./Navbar";
import heroImg from '../assets/images/image-hero-desktop.jpg';
import '../App.css';

function Hero() {
    return(
        <div className="hero-section" style={{backgroundImage: `url(${heroImg})`}}>
            <Navbar />
        </div>
    )
}

export default Hero;