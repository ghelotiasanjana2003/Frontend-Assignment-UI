import "./CardSlider.css";

function Occasion({ data, type }) {

    return (
        <div className="slider-wrapper">
            <div className="scroll-container3">

                {data.map((item, i) => (
                    <div key={i} className="slider-card3">

                        <div className="card-left3">

                            <img src={item.img} alt="" />
                            <div className="occasion">
                                {item.text}
                            </div>

                        </div>

                    </div>
                ))}

            </div>
        </div>
    );
}

export default Occasion;
