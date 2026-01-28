import "./CardSlider.css";
import { FaArrowRight, FaArrowUp } from "react-icons/fa";
function Featured({ data }) {

    return (
        <div className="slider-wrapper">
            <div className="scroll-container3">

                {data.map((item, i) => (
                    <div key={i} className="slider-card5">

                        <div className="card-left3">

                            <img src={item.img} alt="" />
                            <div className="dinner">
                                Best Dinner Spots
                                <br  className="mt-2"></br>
                                <span>
                                37 Places <FaArrowRight style={{width:'10px'}}/>
                                </span>
                            </div>

                        </div>


                    </div>
                ))}

            </div>
        </div>
    );
}

export default Featured;
