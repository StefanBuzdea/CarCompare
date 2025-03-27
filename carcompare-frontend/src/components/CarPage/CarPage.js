import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import './CarPage.css';
import logoCarCompare from '../../images/logoCarCompare.jpg';

const CarPage = () => {

    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState("");

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const handleSearch = (e) => {
        if (e.key === "Enter" && searchQuery.trim() !== "") {
            navigate(`/searchcars?query=${encodeURIComponent(searchQuery.trim())}`);
        }
    };

    const { id } = useParams();
    const [car, setCar] = useState(null);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        fetch(`http://localhost:8081/api/cars/${id}`)
            .then(response => response.json())
            .then(data => setCar(data))
            .catch(error => console.error("Error fetching car details:", error));

        fetch("http://localhost:8081/api/users/me", {
            credentials: "include"
        })
            .then(res => res.text())
            .then(text => {
                setIsLoggedIn(text.startsWith("Logged in as:"));
            })
            .catch(err => console.error("Session check error:", err));
    }, [id]);

    const handleLogout = () => {
        fetch("http://localhost:8081/api/users/logout", {
            method: "POST",
            credentials: "include"
        }).then(() => {
            setIsLoggedIn(false);
            window.location.reload();
        });
    };

    if (!car) {
        return <p>Loading car details...</p>;
    }

    // Evită eroarea .split() pe undefined
    const imageUrls = car.imageUrls ? car.imageUrls.split(', ') : ["https://via.placeholder.com/200"];

    const nextImage = () => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % imageUrls.length);
    };

    const prevImage = () => {
        setCurrentImageIndex((prevIndex) => (prevIndex - 1 + imageUrls.length) % imageUrls.length);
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
                    <input
                        type="text"
                        className="search-bar"
                        placeholder="Search cars..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={handleSearch}
                    />
                </div>
                <div className="auth-buttons">
                    {isLoggedIn ? (
                        <button className="auth-btn" onClick={handleLogout}>Logout</button>
                    ) : (
                        <>
                            <button className="auth-btn" onClick={() => window.location.href = '/login'}>Login</button>
                            <button className="auth-btn" onClick={() => window.location.href = '/signup'}>Sign Up</button>
                        </>
                    )}
                </div>
            </header>

            <main className="car-page-main">
                <div className="cp-car-content">
                    <div className="cp-car-images-section">
                        <div className="cp-image-container">
                            <button className="cp-arrow cp-left" onClick={prevImage}>{"<"}</button>
                            <img
                                src={imageUrls[currentImageIndex]}
                                alt={`${car.brand} ${car.model}`}
                                className="cp-car-image"
                            />
                            <button className="cp-arrow cp-right" onClick={nextImage}>{">"}</button>
                        </div>
                        <div className="cp-title-button-container">
                            <h2>{car.model}</h2>
                            <button
                                className="cp-compare-btn"
                                onClick={() =>
                                    navigate("/comparecars", {
                                        state: {
                                            brand: car.brand,
                                            model: car.model,
                                            year: car.productionYears?.split(",")[0]?.trim() || ""
                                        }
                                    })
                                }
                            >
                                Compare With Another Car
                            </button>

                        </div>
                    </div>

                    <div className="cp-car-info-section">
                        <div className="cp-car-specs">
                            <h3>Specifications</h3>
                            <table className="cp-specs-table">
                                <tbody>
                                    <tr><th>Engine</th><td>{car.engineSpecsTitle || "N/A"}</td></tr>
                                    <tr><th>Cylinders</th><td>{car.cylinders || "N/A"}</td></tr>
                                    <tr><th>Displacement</th><td>{car.displacement || "N/A"}</td></tr>
                                    <tr><th>Power</th><td>{car.power || "N/A"}</td></tr>
                                    <tr><th>Torque</th><td>{car.torque || "N/A"}</td></tr>
                                    <tr><th>Fuel Type</th><td>{car.fuel || "N/A"}</td></tr>
                                    <tr><th>Top Speed</th><td>{car.topSpeed || "N/A"}</td></tr>
                                    <tr><th>Weight</th><td>{car.unladenWeight || "N/A"}</td></tr>
                                    <tr><th>Length</th><td>{car.length || "N/A"}</td></tr>
                                    <tr><th>Width</th><td>{car.width || "N/A"}</td></tr>
                                    <tr><th>Height</th><td>{car.height || "N/A"}</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
                {/* <section className="cp-user-reviews">
                    <h3>User Reviews</h3>
                    <div className="cp-reviews">
                        {car.reviews.map((review, index) => (
                            <div key={index} className="cp-review">
                                <p>Rating: {review.rating} / 5</p>
                                <p><strong>{review.username}:</strong> {review.comment}</p>
                            </div>
                        ))}
                    </div>
                </section> */}
            </main>
        </div>
    );
};

export default CarPage;
