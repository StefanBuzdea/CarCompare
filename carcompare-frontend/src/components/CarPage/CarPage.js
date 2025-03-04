import React, { useState } from 'react';
import './CarPage.css';
import logoCarCompare from '../../images/logoCarCompare.jpg';

const CarPage = () => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const car = {
        brand: "AC",
        model: "AC 428 Convertible",
        production_years: "1966, 1967, 1968, 1969, 1970, 1971",
        engine_specs_title: "7.0L V8 3AT (350 HP)",
        cylinders: "V8",
        displacement: "7017 cm3",
        power: "350 HP @ 4600 RPM",
        torque: "462 lb-ft @ 2800 RPM",
        fuel: "Gasoline",
        top_speed: "174 mph (4420 mm)",
        unladen_weight: "3143 lbs (1426 kg)",
        length: "174 in (4420 mm)",
        width: "67 in (1702 mm)",
        height: "51 in (1295 mm)",
        brand_logo_url: "https://s1.cdn.autoevolution.com/images/producers/ac-sm.jpg",
        model_url: "https://www.autoevolution.com/cars/ac-428-convertible-1966.html",
        image_urls: [
            "https://s1.cdn.autoevolution.com/images/gallery/ac-428-convertible-1966-7054_1.jpg",
            "https://s1.cdn.autoevolution.com/images/gallery/ac-428-convertible-1966-7054_2.jpg",
            "https://s1.cdn.autoevolution.com/images/gallery/ac-428-convertible-1966-7054_3.jpg",
            "https://s1.cdn.autoevolution.com/images/gallery/ac-428-convertible-1966-7054_4.jpg",
            "https://s1.cdn.autoevolution.com/images/gallery/ac-428-convertible-1966-7054_5.jpg",
            "https://s1.cdn.autoevolution.com/images/gallery/ac-428-convertible-1966-7054_6.jpg"
        ],
        reviews: [
            { username: "JohnDoe", comment: "Fantastic car, a true classic!", rating: 5 },
            { username: "CarFanatic", comment: "Incredible design, but not the best performance.", rating: 4 }
        ]
    };

    const nextImage = () => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % car.image_urls.length);
    };

    const prevImage = () => {
        setCurrentImageIndex((prevIndex) => (prevIndex - 1 + car.image_urls.length) % car.image_urls.length);
    };

    return (
        <div className="car-page">
            <header className="header">
                <div className="logo">
                    <a href="/">
                        <img src={logoCarCompare} alt="Car Compare Logo" className="logo-image" />
                    </a>
                </div>
                <div className="search-container">
                    <input type="text" className="search-bar" placeholder="Search cars..." />
                </div>
                <div className="auth-buttons">
                    <button className="auth-btn" onClick={() => window.location.href = '/login'} >Login</button>
                    <button className="auth-btn" onClick={() => window.location.href = '/signup'}>Sign Up</button>
                </div>
            </header>

            <main className="car-page-main">
                <div className="cp-car-content">
                    <div className="cp-car-images-section">
                        <div className="cp-image-container">
                            <button className="cp-arrow cp-left" onClick={prevImage}>{"<"}</button>
                            <img
                                src={car.image_urls[currentImageIndex]}
                                alt={`${car.brand} ${car.model}`}
                                className="cp-car-image"
                            />
                            <button className="cp-arrow cp-right" onClick={nextImage}>{">"}</button>
                        </div>
                        <div className="cp-title-button-container">
                            <h2>{car.model}</h2>
                            <button className="cp-compare-btn">Compare With Another Car</button>
                        </div>
                    </div>

                    <div className="cp-car-info-section">
                        <div className="cp-car-specs">
                            <h3>Specifications</h3>
                            <table className="cp-specs-table">
                                <tbody>
                                    <tr>
                                        <th>Engine</th>
                                        <td>{car.engine_specs_title}</td>
                                    </tr>
                                    <tr>
                                        <th>Cylinders</th>
                                        <td>{car.cylinders}</td>
                                    </tr>
                                    <tr>
                                        <th>Displacement</th>
                                        <td>{car.displacement}</td>
                                    </tr>
                                    <tr>
                                        <th>Power</th>
                                        <td>{car.power}</td>
                                    </tr>
                                    <tr>
                                        <th>Torque</th>
                                        <td>{car.torque}</td>
                                    </tr>
                                    <tr>
                                        <th>Fuel Type</th>
                                        <td>{car.fuel}</td>
                                    </tr>
                                    <tr>
                                        <th>Top Speed</th>
                                        <td>{car.top_speed}</td>
                                    </tr>
                                    <tr>
                                        <th>Weight</th>
                                        <td>{car.unladen_weight}</td>
                                    </tr>
                                    <tr>
                                        <th>Length</th>
                                        <td>{car.length}</td>
                                    </tr>
                                    <tr>
                                        <th>Width</th>
                                        <td>{car.width}</td>
                                    </tr>
                                    <tr>
                                        <th>Height</th>
                                        <td>{car.height}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <section className="cp-user-reviews">
                    <h3>User Reviews</h3>
                    <div className="cp-reviews">
                        {car.reviews.map((review, index) => (
                            <div key={index} className="cp-review">
                                <p>Rating: {review.rating} / 5</p>
                                <p><strong>{review.username}:</strong> {review.comment}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </main>

        </div>
    );
};

export default CarPage;
