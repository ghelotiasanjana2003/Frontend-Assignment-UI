import "./CardSlider.css";
import { FaArrowRight, FaArrowUp } from "react-icons/fa";
import { useState } from "react";

function Posts({ data }) {

  const [showAll, setShowAll] = useState(false);

  const visibleData = showAll ? data : data.slice(0, 6);

  return (
    <div className="slider-wrapper">

      <div className="scroll-container3">

        {visibleData.map((item, i) => (
          <div key={i} className="slider-card4">

            <div className="card-left3">
              <img src={item.img} alt="img" />
            </div>

          </div>
        ))}

      </div>


      {data.length > 6 && (

        <button
          className="view-more"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? (
            <>
              View Less <FaArrowUp />
            </>
          ) : (
            <>
              View More <FaArrowRight />
            </>
          )}
        </button>

      )}

    </div>
  );
}

export default Posts;
