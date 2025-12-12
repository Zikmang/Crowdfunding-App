import Hero from "./components/Hero";
import './App.css';
import Intro from "./components/Intro";
import Stats from "./components/Stats";
import About from "./components/About";
import Modal from "./components/Modal";
import Appreciation from "./components/Appreciation";
import { useState } from "react";

function App(){
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [success, setSuccess] = useState(false);

    const [campaignStats, setCampaingnStats] = useState({
        totalBacked: 89914,
        totalBackers: 5007,
        daysLeft: 56
    })

    const [stock, setStock] = useState({
        bamboo: 101,
        black: 64
    })

    const closeSuccess = () => setSuccess(false)

    function updatePledge(amount, rewardId){
        const valueToAdd = Number(amount) || 0;
        setCampaingnStats(prev => ({...prev,
            totalBacked: prev.totalBacked + valueToAdd,
            totalBackers: prev.totalBackers + 1,
        }))

        setStock(prev => {
            if (rewardId === 'bamboo'){
                return{...prev, bamboo: prev.bamboo - 1}
            }
            if(rewardId === 'black'){
                return{...prev, black: prev.black - 1}
            }

            return prev
        })

        setIsModalOpen(false);
        setSuccess(true);
    }

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);
    return(
        <div className="App">
            <Hero />
            <main className="main-container">
                <Intro openModal={openModal}/>
                <Stats stats={campaignStats}/>
                <About stock={stock}/>
            </main>
            <Modal 
            isOpen={isModalOpen}
            onClose={closeModal}
            pledged={updatePledge}
            stock={stock}
            />
            {success && <Appreciation onClose={closeSuccess} />}
            
        </div>
    )
}

export default App;