import "./LandingPage.css";
import { useState } from "react";
import { FaMapMarkerAlt, FaChevronUp, FaChevronDown } from "react-icons/fa";
import CardSlider from "./CardSlider";
import Gallery from "./Gallery";
import CardSliderImages from "./CardSliderImages";
import ShareReview from "./ShareReview";
import Occasion from "./Occasion";
import Posts from "./Posts";
import Faq from './Faq';
import Featured from "./Featured";
/* ---------------- DATA ---------------- */

const TABS = [
    "Overview",
    "Menu",
    "Package",
    "Event",
    "Gallery",
    "Teaser",
    "About",
    "Review",
    "Posts",
];

const MENU_DATA = [
    {
        title: "Starters",
        items: [
            {
                name: "Warm Quinoa Salad",
                price: 349,
                type: "veg",
                img: "/assets/icon3.png",
            },
            {
                name: "Miso Healthy Sauté",
                price: 594,
                type: "veg",
                img: "/assets/icon3.png",
            },
            {
                name: "Chicken Wings",
                price: 699,
                type: "nonveg",
                img: "/assets/icon3.png",
            },
            {
                name: "Braised Beans & Potato",
                price: 569,
                type: "veg",
                img: "/assets/icon3.png",
            },
        ],
    },
    {
        title: "Main Course",
        items: [
            {
                name: "Grilled Chicken",
                price: 799,
                type: "nonveg",
                img: "/assets/icon3.png",
            },
            {
                name: "Healthy Caesar Salad",
                price: 499,
                type: "veg",
                img: "/assets/icon3.png",
            },
        ],
    },
    {
        title: "Rice",
        items: [
            {
                name: "Warm Quinoa Salad",
                price: 349,
                type: "veg",
                img: "/assets/icon3.png",
            },
            {
                name: "Miso Healthy Sauté",
                price: 594,
                type: "veg",
                img: "/assets/icon3.png",
            },
            {
                name: "Chicken Wings",
                price: 699,
                type: "nonveg",
                img: "/assets/icon3.png",
            },
            {
                name: "Braised Beans & Potato",
                price: 569,
                type: "veg",
                img: "/assets/icon3.png",
            },
        ],
    },
    {
        title: "Breads",
        items: [
            {
                name: "Warm Quinoa Salad",
                price: 349,
                type: "veg",
                img: "/assets/icon3.png",
            },
            {
                name: "Miso Healthy Sauté",
                price: 594,
                type: "veg",
                img: "/assets/icon3.png",
            },
            {
                name: "Chicken Wings",
                price: 699,
                type: "nonveg",
                img: "/assets/icon3.png",
            },
            {
                name: "Braised Beans & Potato",
                price: 569,
                type: "veg",
                img: "/assets/icon3.png",
            },
        ],
    },
];
const PACKAGE_DATA = [
    {
        title: "Package",
        items: [
            {
                image: "/assets/card-image.png",
                user: "Rohit Sharma",
                title: "F-Bar Package",
                rating: 4.1,
                reviews: 3,
                location: "DLP Phase 3, Gurugram",
                distance: "1.2 km",
                tags: ["3 Starters", "2 Main Course"],
                price: 2900,
                button: "Book Now",
                category: " IMFL Drinks +FOOD",
                duration1: "3 hrs ",
                duration2: "4 hrs ",
                saving: "340"
            },

            {
                image: "/assets/card-image.png",
                user: "Amit Verma",
                title: "Party Combo",
                rating: 4.3,
                reviews: 5,
                location: "Cyber Hub",
                distance: "2 km",
                tags: ["Drinks", "Snacks"],
                price: 3200,
                button: "Book Now",
                category: " IMFL Drinks +FOOD",
                duration1: "3 hrs ",
                duration2: "4 hrs ",
                saving: "50"
            },
        ],
    },
    {
        title: "Events",
        button: "Buy Tickets",
        items: [
            {
                image: "/assets/card-image.png",
                user: "Amit Verma",
                title: "Party Combo",
                rating: 4.3,
                reviews: 5,
                location: "Cyber Hub",
                distance: "2 km",
                tags: ["Drinks", "Snacks"],
                price: 3200,
                button: "Book Now",
                category: " IMFL Drinks +FOOD",
                duration1: "3 hrs ",
                duration2: "4 hrs ",
                saving: "200"
            },

            {
                image: "/assets/card-image.png",
                user: "Amit Verma",
                title: "Party Combo",
                rating: 4.3,
                reviews: 5,
                location: "Cyber Hub",
                distance: "2 km",
                tags: ["Drinks", "Snacks"],
                price: 3200,
                button: "Book Now",
                category: " IMFL Drinks +FOOD",
                duration1: "3 hrs ",
                duration2: "4 hrs ",
                saving: "4330"
            },
        ],
    },
    {
        title: "venue",
        items: [
            {
                image: "/assets/card-image.png",
                user: "Rohit Sharma",
                title: "F-Bar Package",
                rating: 4.1,
                reviews: 3,
                location: "DLP Phase 3, Gurugram",
                distance: "1.2 km",
                tags: ["3 Starters", "2 Main Course"],
                price: 2900,
                button: "Book Now",
                category: " IMFL Drinks +FOOD",
                duration1: "3 hrs ",
                duration2: "4 hrs ",
                saving: "203"
            },

            {
                image: "/assets/card-image.png",
                user: "Amit Verma",
                title: "Party Combo",
                rating: 4.3,
                reviews: 5,
                location: "Cyber Hub",
                distance: "2 km",
                tags: ["Drinks", "Snacks"],
                price: 3200,
                button: "Book Now",
                category: " IMFL Drinks +FOOD",
                duration1: "3 hrs ",
                duration2: "4 hrs ",
                saving: "20"
            },
        ],
    },
];
const imagesData = [
    {
        img: "https://images.unsplash.com/photo-1510627498534-cf7e9002facc",
        text:'Corporate Party'
    },
    {
        img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
        text:'Birthday Party'
    },
    {
        img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
        text:'Rooftop Party'
    },
    {
        img: "https://images.unsplash.com/photo-1510627498534-cf7e9002facc",
        text:'Bachelor Party'
    },
    {
        img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
        text:'Birthday Party'
    },
]
const postData = [
    {
        img: "/assets/post1.png"
    },
    {
        img: "/assets/post2.png"
    },
    {
        img: "/assets/post3.png"
    },
    {
        img: "/assets/post4.png"
    },
    {
        img: "/assets/post5.png"
    },
    {
        img: "/assets/post6.png"
    },
    {
        img: "/assets/post1.png"
    },
    {
        img: "/assets/post2.png"
    },
    {
        img: "/assets/post3.png"
    },
]
const featureData = [
    {
        img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4"
    },
    {
        img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4"
    },
    {
        img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4"
    },
]
/* ---------------- COMPONENT ---------------- */

function LandingPage() {
    const [activeTab, setActiveTab] = useState("Overview");
    const [openSection, setOpenSection] = useState("Starters");
    const [foodType, setFoodType] = useState("veg");
    return (
        <div className="layout">
            <main className="main">

                {/* ---------------- HEADER ---------------- */}

                <div className="profile-card">

                    <div className="profile-left">
                        <img src="/assets/f-bar.png" alt="" />

                        <div>

                            <div className="d-flex gap-2 align-items-end">
                                <h3 className="mb-0">F-bar</h3>
                                <span>⭐ 4.1</span>
                                <span style={{ textDecoration: "underline" }}>
                                    Review
                                </span>
                                <span>(03)</span>
                            </div>

                            <p className="mt-2 text-muted">
                                <FaMapMarkerAlt size={12} />
                                &nbsp; DLP Phase 3, Gurugram

                                <span className="distance">
                                    1.2 Kms
                                </span>
                            </p>

                            <div className="stats">
                                <div><b>153</b><span>Publications</span></div>
                                <div><b>209</b><span>Followers</span></div>
                                <div><b>43</b><span>Mutual</span></div>
                            </div>

                        </div>
                    </div>

                    <div className="profile-btns">
                        <button className="primary">Follow</button>
                        <button>Message</button>
                        <button>Suggest</button>
                    </div>

                </div>

                {/* ---------------- TABS ---------------- */}

                <div className="tabs">

                    {TABS.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={activeTab === tab ? "active" : ""}
                        >
                            {tab}
                        </button>
                    ))}

                </div>

                {/* ---------------- CONTENT ---------------- */}

                {/* OVERVIEW */}

                {activeTab === "Overview" && (
                    <>
                        <h4 className="mb-3" style={{ fontWeight: '700' }}>Menu - À la carte</h4>

                        <div className="menu">

                            <div className="filter">

                                <button
                                    className={foodType === "veg" ? "active" : ""}
                                    onClick={() => setFoodType("veg")}
                                >
                                    Veg
                                </button>

                                <button
                                    className={foodType === "nonveg" ? "active" : ""}
                                    onClick={() => setFoodType("nonveg")}
                                >
                                    Non-Veg
                                </button>

                            </div>


                            {/* ACCORDION */}

                            {MENU_DATA.map((section) => (
                                <div
                                    key={section.title}
                                    className="accordion-section"
                                >

                                    {/* Title */}
                                    <div
                                        className="accordion-header d-flex justify-content-between"
                                        onClick={() =>
                                            setOpenSection(
                                                openSection === section.title
                                                    ? ""
                                                    : section.title
                                            )
                                        }
                                    >
                                        <h4 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '20px' }}
                                        >{section.title}</h4>
                                        <span>
                                            {openSection === section.title ? (
                                                <FaChevronUp />
                                            ) : (
                                                <FaChevronDown />
                                            )}

                                        </span>
                                    </div>

                                    {/* Body */}
                                    {openSection === section.title && (

                                        <div className="grid">

                                            {section.items
                                                .filter(item => item.type === foodType)
                                                .map((item, i) => (

                                                    <div
                                                        className="food-card"
                                                        key={i}
                                                    >

                                                        <img
                                                            src={item.img}
                                                            alt=""
                                                        />

                                                        <div className="info">

                                                            <h5>
                                                                <img src="/assets/green.svg"   alt="img"
                                                                    style={{
                                                                        width: '20px',
                                                                        height: '20px',
                                                                        borderRadius: '0',
                                                                        marginRight: '5px'
                                                                    }} />
                                                                {item.name}
                                                            </h5>

                                                            <p>
                                                                Refreshing blend of healthy
                                                                veggies
                                                            </p>

                                                            <div className="tags">
                                                                <span>Bestseller</span>
                                                                <span>Healthy</span>
                                                                <span>Light</span>
                                                            </div>

                                                        </div>

                                                        <div className="price">
                                                            ₹{item.price}
                                                        </div>

                                                    </div>
                                                ))}

                                        </div>
                                    )}

                                </div>
                            ))}

                        </div>


                        {PACKAGE_DATA
                            .filter(item =>
                                item.title.toLowerCase() === "package" ||
                                item.title.toLowerCase() === "events"
                            )
                            .map((item, i) => {
                                return (
                                    <div key={i}>

                                        <h3
                                            className="mb-0 mt-3"
                                            style={{ fontSize: "20px" }}
                                        >
                                            {item.title}
                                        </h3>

                                        <CardSlider
                                            data={item.items}
                                            type={item.title.toLowerCase()}
                                        />

                                    </div>
                                );
                            })}


                        <h3 className="mb-0 mt-3" style={{ fontSize: '20px' }}>Gallery</h3>
                        <Gallery />

                        <h3 className="mb-0 mt-5" style={{ fontSize: '20px' }}>Teaser</h3>
                        <CardSliderImages
                            data={imagesData}
                        />

                        {/* ABOUT SECTION */}

                        <div className="about-section">

                            <h3 className="about-title">
                                About The &lt; name of the Venue &gt;
                            </h3>

                            <p className="about-desc">
                                The Grand Sapphire Hall is a premier event venue located in the heart of Delhi.
                                Known for its luxurious interiors, elegant ambiance, and top-notch services,
                                it is the perfect location for weddings, corporate events, receptions,
                                and social gatherings.
                                <span className="read-more"> Read More....</span>
                            </p>

                            <div className="about-divider"></div>

                            <div className="about-block">

                                <h4 className="about-title">Highlights</h4>

                                <div className="about-grid">

                                    <ul>
                                        <li>Capacity : Up to 500 guest</li>
                                        <li>In-house Catering & DJ</li>
                                        <li>Air Conditioned Banquet Halls</li>
                                    </ul>

                                    <ul>
                                        <li>Valet Parking Available</li>
                                        <li>Dedicated Bridal Room</li>
                                    </ul>

                                </div>

                            </div>

                            <div className="about-divider"></div>

                            <div className="about-block">

                                <h4 className="about-title">Venue Features</h4>

                                <div className="about-grid">

                                    <ul>
                                        <li>Stage Setup</li>
                                        <li>Lawn + Indoor Halls</li>
                                        <li>Live counters</li>
                                    </ul>

                                    <ul>
                                        <li>Led Screens</li>
                                        <li>Custom Decor</li>
                                    </ul>

                                </div>

                            </div>

                            <div className="about-divider"></div>

                        </div>

                        {/* SHARE REVIEW */}
                        <ShareReview />

                        {/* OCCASION */}
                        <h3 className="mb-0 mt-5" style={{ fontSize: '20px' }}>Occasion for</h3>
                        <Occasion
                            data={imagesData}
                        />
                        {/* Posts */}
                        <h3 className="mb-0 mt-5" style={{ fontSize: '20px' }}>Posts</h3>
                        <Posts
                            data={postData}
                        />

                        {/* FAQS */}
                        <Faq />

                        {/* FEATURED */}
                        <h3 className="mb-0 mt-5" style={{ fontSize: '20px' }}>Featured In</h3>
                        <Featured
                            data={featureData}
                        />

                        {/* Recommended Venues */}
                        <h3 className="mb-0 mt-3" style={{ fontSize: '20px' }}>Recommended Venues</h3>

                        <CardSlider
                            data={PACKAGE_DATA.find(item => item.title === "venue")?.items || []}
                            type="venue"
                        />
                    </>
                )}
                {activeTab === "Posts" && (
                    <>

                        {/* Posts */}
                        <h3 className="mb-0 mt-5" style={{ fontSize: '20px' }}>Posts</h3>
                        <Posts
                            data={postData}
                        />

                        {/* FAQS */}
                        <Faq />

                        {/* FEATURED */}
                        <h3 className="mb-0 mt-5" style={{ fontSize: '20px' }}>Featured In</h3>
                        <Featured
                            data={featureData}
                        />

                        {/* Recommended Venues */}
                        <h3 className="mb-0 mt-3" style={{ fontSize: '20px' }}>Recommended Venues</h3>

                        <CardSlider
                            data={PACKAGE_DATA.find(item => item.title === "venue")?.items || []}
                            type="venue"
                        />
                    </>
                )}
                {/* OTHER TABS (STATIC FOR NOW) */}

                {activeTab !== "Overview" && activeTab !== "Posts" && (
                    <div className="static-tab">
                        <h2>{activeTab}</h2>

                        <p>
                            This is static content for{" "}
                            <b>{activeTab}</b> tab.
                        </p>
                    </div>
                )}

                {/* Bottom CTA Bar */}
                <div className="landing-cta-bar">
                    <div className="d-flex gap-2" style={{ backgroundColor: 'white', borderRadius: '45px', padding: '10px' }}>
                        <div className="cta-item">
                            <span className="cta-icon">
                                <img src="/assets/percent.png"   alt="img"/>
                            </span>
                            <div>
                                <p>Pay Now</p>
                                <small>Flat 25% off</small>
                            </div>
                            <div className="d-flex gap-2" style={{ backgroundColor: 'white', borderRadius: '35px', padding: '10px' }}>
                                <img src="/assets/tulip.png"   alt="img"/>
                                <small style={{ color: '#7464E4', fontSize: '12px' }}>Usable Tulips 400</small>
                            </div>
                        </div>

                        <div className="cta-item"
                            style={{
                                background: 'linear-gradient(90deg, rgba(116, 100, 228, 0.3) 0%, rgba(181, 167, 139, 0.3) 100%)'

                            }}
                        >
                            <span className="cta-icon">
                                <img src="/assets/book.png"   alt="img"/>
                            </span>
                            <div>
                                <p>Pre-Booking</p>
                                <small>Get Discount upto 55%</small>
                            </div>
                        </div>
                    </div>


                </div>

            </main>

        </div>
    );
}

export default LandingPage;
