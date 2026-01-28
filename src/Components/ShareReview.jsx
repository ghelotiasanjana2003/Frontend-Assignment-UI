import "./ShareReview.css";
import { FaPen } from "react-icons/fa";

function ShareReview() {
    return (
        <div className="share-review-wrapper">

            <div className="share-review-card">

                {/* LEFT CONTENT */}
                <div className="share-left">

                    <h3>
                        Share Your Review, Earn Carrots!
                    </h3>

                    <p>
                        Tell us about your experience and help others make better
                        choices. As a thank you, we’ll reward you with carrots
                        for every review you share!
                    </p>

                    <span className="share-link">
                        Be the first to write a review
                    </span>

                    <button className="share-btn">
                        <FaPen />
                        Write Review
                    </button>

                </div>


                {/* RIGHT IMAGE */}
                <div className="share-right">

                    <img
                        src="/assets/review.png"
                        alt="review"
                    />

                </div>

            </div>

        </div>
    );
}

export default ShareReview;
