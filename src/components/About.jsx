import Reward from "./Reward";
import { useState } from "react";

function About({stock}) {

    
    
    return(
        <div className="card about-section">
            <div className="about-page">
                <h2>About this project</h2>
                <p>
                    The Mastercraft Bamboo Monitor Riser is a sturdy and stylish platform that elevates 
                    your screen to a more comfortable viewing height. Placing your monitor at eye level has 
                    the potential to improve your posture and make you more comfortable while at work, 
                    helping you stay focused on the task at hand.
                </p>
                <p>
                    Featuring artisan craftsmanship, the simplicity of design creates extra desk space below 
                    your computer to allow notepads, pens, and USB sticks to be stored under the stand.
                </p>

            </div>

            <div className="reward-list">
                <Reward 
                    title="Bamboo Stand"
                    pledge= "25"
                    text= "You get an ergonomic stand made of natural bamboo. You've helped us launch our promotional campaign, and you'll be added to a special Backer member list."
                    left={stock.bamboo}
                />

                <Reward
                    title='Black Edition Stand'
                    pledge='75'
                    text= "You get a Black Special Edition computer stand and a personal thank you. You'll be added to our Backer member list. Shipping is included."
                    left={stock.black}
                 />
                <Reward
                    title="Mahogany Special Edition"
                    pledge="200"
                    text="You get two Special Edition Mahogany stands, a Backer T-Shirt, and a personal thank you. You'll be added to our Backer member list. Shipping is included."
                    left={0}
                />
            </div>

       </div>
    )
}

export default About;