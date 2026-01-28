import "./CardSlider.css";
import {
    FaMapMarkerAlt,
    FaStar,
    FaHeart,
    FaShareAlt,
    FaCheckCircle,
} from "react-icons/fa";
import { MdTune, MdFilterList } from "react-icons/md";
import { useState } from "react";
import { FaUtensils } from "react-icons/fa";
import { FaHourglassHalf } from "react-icons/fa";

function CardSlider({ data, type }) {

    const [liked, setLiked] = useState({});

    return (
        <div className="slider-wrapper">
            <div className="scroll-container">

                {data.map((item, i) => (
                    <div key={i} className="slider-card">

                        <div className="card-left">

                            <img src={item.image} alt="" />

                            <div className="card-icons">

                                <div
                                    className={`card-icons-div ${liked[i] ? "liked" : ""}`}
                                    onClick={() =>
                                        setLiked(prev => ({ ...prev, [i]: !prev[i] }))
                                    }
                                >
                                    <FaHeart />
                                </div>

                                <div
                                    className="card-icons-div"
                                    onClick={() => {
                                        if (navigator.share) {
                                            navigator.share({
                                                title: item.title,
                                                text: "Check this package",
                                                url: window.location.href,
                                            });
                                        } else {
                                            alert("Link copied!");
                                            navigator.clipboard.writeText(window.location.href);
                                        }
                                    }}
                                >
                                    <FaShareAlt />
                                </div>

                            </div>


                        </div>


                        <div className="card-right">

                            <div className="d-flex justify-content-between card-right-div">
                                <div className="card-top">

                                    <div className="user-row">
                                        <img
                                            src="https://i.imgur.com/1X6R0Qk.png"
                                            alt=""
                                        />
                                        <span style={{color:'#070707'}}>
                                            <bold style={{fontWeight:'600'}}> {item.user}</bold> attended here last
                                        </span>
                                    </div>

                                    <div className="title-row">

                                        <div className="d-flex gap-2 align-items-end">

                                            <img src="/assets/f-bar.png" alt="" />
                                            <h4 className="mb-0">{item.title}</h4>
                                            <span>⭐ {item.rating} ({item.reviews})</span>
                                            <span style={{ textDecoration: "underline" }}>
                                                Review
                                            </span>
                                            <span>(03)</span>
                                        </div>

                                        <p className="mt-2 text-muted">
                                            <FaMapMarkerAlt size={12} />
                                            &nbsp; {item.location}

                                            <span className="distance">
                                                {item.distance}
                                            </span>
                                        </p>
                                    </div>

                                    <div className="pill-row">

                                        <span
                                            style={{
                                                color: "#4F4F4F",
                                                fontSize: "16px",
                                                fontWeight: "600",
                                            }}
                                        >
                                            {item.category}
                                            <span style={{ marginLeft: "5px" }}>|</span>
                                        </span>

                                        <span className="pill">
                                            <FaUtensils size={10} style={{marginRight:'3px', marginBottom:'3px'}}/>
                                            3 hrs
                                        </span>

                                        <span className="pill">
                                            <FaHourglassHalf size={10} style={{marginRight:'3px', marginBottom:'3px'}}/>
                                            1.5 hrs
                                        </span>

                                    </div>

                                </div>


                                {/* MIDDLE */}
                                <div className="card-middle">

                                    <div className="inclusion">
                                        <div className="filter-btn-div">
                                            <div className="filter-btn">
                                                <MdFilterList />
                                            </div>
                                            <div className="filter-btn2">
                                                <MdTune />
                                            </div>
                                        </div>
                                        <h5>Inclusion</h5>

                                        {item.tags?.map((tag, j) => {
                                            const color =
                                                j === 0 ? "green" :
                                                    j === 1 ? "red" :
                                                        "gray";

                                            return (
                                                <div
                                                    key={j}
                                                    className={`inclusion-row ${color}`}
                                                >
                                                    {tag}
                                                </div>
                                            );
                                        })}



                                        <span className="more">3+ More</span>
                                    </div>

                                </div>
                            </div>



                            {/* BOTTOM CTA */}
                            <div className="card-cta position-relative">

                                <div className="cta-text">
                                    Choose This Now! <b>₹{item.saving}</b> Would Be Saved Instantly !
                                </div>
                                <div className="cta-line">
                                </div>
                                <button className="cta-btn">
                                    {item.button}
                                </button>


                            </div>

                        </div>

                    </div>
                ))}

            </div>
        </div>
    );
}

export default CardSlider;
