import "./Gallery.css";

const GALLERY_DATA = [
    {
        title: "Ambiance",
        count: 31,
        images: [
            "https://images.unsplash.com/photo-1555396273-367ea4eb4db5",
            "https://images.unsplash.com/photo-1544148103-0773bf10d330",
            "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
        ],
    },
    {
        title: "Food",
        count: 21,
        images: [
            "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe",
            "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
            "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
        ],
    },
    {
        title: "Beverages",
        count: 56,
        images: [
            "https://images.unsplash.com/photo-1510627498534-cf7e9002facc",
            "https://images.unsplash.com/photo-1527169402691-a3fb42e28c82",
            "https://images.unsplash.com/photo-1532635248-6b5f3b5f7f1c",
        ],
    },
];

function Gallery() {
    return (
        <div className="gallery-wrapper">

            {GALLERY_DATA.map((item, i) => (
                <div key={i} className="gallery-card">

                    <h4 className="gallery-title">{item.title}</h4>

                    <div className="stack-container">

                        <img
                            src={item.images[0]}
                            className="stack-img deep"
                              alt="img"
                        />

                        <img
                            src={item.images[1]}
                            className="stack-img back"
                              alt="img"
                        />

                        <img
                            src={item.images[2]}
                            className="stack-img mid"
                              alt="img"
                        />

                        <div className="stack-front">

                            <img
                                src={item.images[2]}
                                className="stack-img front"
                                alt="img"
                            />

                            <div className="stack-overlay">
                                <h3>{item.count}+</h3>
                                <p>Picture</p>
                            </div>

                        </div>

                    </div>


                </div>
            ))}

        </div>
    );
}

export default Gallery;
