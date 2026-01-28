import "./CardSlider.css";
import { useState } from "react";
import { FaGift } from "react-icons/fa";


function CardSliderImages({ data, type }) {

    const [liked, setLiked] = useState({});

    return (
        <div className="slider-wrapper">
            <div className="scroll-container">

                {data.map((item, i) => (
                    <div key={i} className="slider-card2">

                        <div className="card-left2">

                            <img src={item.img} alt="" />
   {/* Earn Badge */}
                            <div className="earn-badge">
                                <FaGift />
                                <span>Earn 25 Tulips</span>
                            </div>
                            <div className="ambience">
                                Ambience
                            </div>

                        </div>


                    </div>
                ))}

            </div>
        </div>
    );
}

export default CardSliderImages;
