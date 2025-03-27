import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import './FinishedCompare.css';
import logoCarCompare from '../../images/logoCarCompare.jpg';

const FinishedCompare = () => {

    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState("");

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const handleSearch = (e) => {
        if (e.key === "Enter" && searchQuery.trim() !== "") {
            navigate(`/searchcars?query=${encodeURIComponent(searchQuery.trim())}`);
        }
    };

    const location = useLocation();
    const { car1Id, car2Id } = location.state || {};

    const [cars, setCars] = useState([null, null]);

    useEffect(() => {
        if (car1Id && car2Id) {
            Promise.all([
                fetch(`http://localhost:8081/api/cars/${car1Id}`).then(res => res.json()),
                fetch(`http://localhost:8081/api/cars/${car2Id}`).then(res => res.json())
            ]).then(setCars);
        }

        fetch("http://localhost:8081/api/users/me", {
            credentials: "include"
        })
            .then(res => res.text())
            .then(text => {
                setIsLoggedIn(text.startsWith("Logged in as:"));
            })
            .catch(err => console.error("Session check error:", err));

    }, [car1Id, car2Id]);

    const handleLogout = () => {
        fetch("http://localhost:8081/api/users/logout", {
            method: "POST",
            credentials: "include"
        }).then(() => {
            setIsLoggedIn(false);
            window.location.reload();
        });
    };

    const handleCarClick = (id) => {
        window.location.href = `/carpage/${id}`;
    };

    return (
        <div className="finished-compare-page">
            {/* Header */}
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

            <main className="fin-main">
                {cars[0] && cars[1] ? (
                    <>
                        {/* Image Comparison */}
                        <section className="fin-image-comparison">
                            {cars.map((car, index) => (
                                <div key={index} className="fin-car-box">
                                    <img
                                        src={car.firstImageUrl}
                                        alt={car.model}
                                        className="fin-car-image"
                                        onClick={() => handleCarClick(car.id)}
                                    />
                                    <h3 className="fin-car-title" onClick={() => handleCarClick(car.id)}>
                                        {car.model}
                                    </h3>
                                </div>
                            ))}
                        </section>

                        {/* User Review Section - STATIC TEXT */}
                        <section className="fin-user-review">
                            <h2>Based on User Review</h2>
                            <p>
                                The {cars[0].model} is a luxurious grand touring vehicle, delivering a strong performance
                                with its {cars[0].engineSpecsTitle} and {cars[0].power}. In contrast, the {cars[1].model} offers modern tech,
                                comfort, and an efficient {cars[1].engineSpecsTitle} with {cars[1].power}.
                            </p>
                        </section>

                        {/* Technical Comparison Table */}
                        <section className="fin-technical-comparison">
                            <h2>Technical Comparison</h2>
                            <table className="fin-table">
                                <thead>
                                    <tr>
                                        <th>Specification</th>
                                        <th>{cars[0].model}</th>
                                        <th>{cars[1].model}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr><td>Engine</td><td>{cars[0].engineSpecsTitle}</td><td>{cars[1].engineSpecsTitle}</td></tr>
                                    <tr><td>Horsepower</td><td>{cars[0].power}</td><td>{cars[1].power}</td></tr>
                                    <tr><td>Torque</td><td>{cars[0].torque}</td><td>{cars[1].torque}</td></tr>
                                    <tr><td>Drive Type</td><td>{cars[0].driveType}</td><td>{cars[1].driveType}</td></tr>
                                    <tr><td>Gearbox</td><td>{cars[0].gearbox}</td><td>{cars[1].gearbox}</td></tr>
                                    <tr><td>Fuel</td><td>{cars[0].fuel}</td><td>{cars[1].fuel}</td></tr>
                                    <tr><td>Top Speed</td><td>{cars[0].topSpeed}</td><td>{cars[1].topSpeed}</td></tr>
                                    <tr><td>Weight</td><td>{cars[0].unladenWeight}</td><td>{cars[1].unladenWeight}</td></tr>
                                </tbody>
                            </table>
                        </section>

                        {/* Compare Other Cars Button */}
                        <div className="fin-button-container">
                            <button className="fin-compare-btn" onClick={() => window.location.href = '/comparecars'}>
                                Compare Other Cars
                            </button>
                        </div>
                    </>
                ) : (
                    <p style={{ textAlign: "center", paddingTop: "5vh" }}>Loading comparison...</p>
                )}
            </main>
        </div>
    );
};

export default FinishedCompare;
