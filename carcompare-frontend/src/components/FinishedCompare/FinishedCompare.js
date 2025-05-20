import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import './FinishedCompare.css';
import logoCarCompare from '../../images/logoCarCompare.png';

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

    const [keywordsCar1, setKeywordsCar1] = useState([]);
    const [keywordsCar2, setKeywordsCar2] = useState([]);
    const [reviewComparisonError, setReviewComparisonError] = useState("");
    const [reviewComparisonText, setReviewComparisonText] = useState("");



    useEffect(() => {
        if (car1Id && car2Id) {
            Promise.all([
                fetch(`http://localhost:8081/api/cars/${car1Id}`).then(res => res.json()),
                fetch(`http://localhost:8081/api/cars/${car2Id}`).then(res => res.json())
            ]).then(setCars);

            // Adăugăm extragerea review insights
            Promise.all([
                fetch(`http://localhost:8081/api/reviews/review-insights/${car1Id}`).then(res => res.json()),
                fetch(`http://localhost:8081/api/reviews/review-insights/${car2Id}`).then(res => res.json())
            ]).then(([insights1, insights2]) => {
                if (insights1.status === "ok") setKeywordsCar1(insights1.keywords);
                if (insights2.status === "ok") setKeywordsCar2(insights2.keywords);

                if (insights1.status !== "ok" || insights2.status !== "ok") {
                    setReviewComparisonError("Cannot compare on User Reviews. Insufficient reviews.");
                }
            });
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

    useEffect(() => {
        if (
            cars[0] && cars[1] &&
            keywordsCar1.length > 0 && keywordsCar2.length > 0
        ) {
            fetch("http://localhost:8081/api/ai/compare-reviews", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    brand1: cars[0].brand,
                    model1: cars[0].model,
                    keywords1: keywordsCar1,
                    brand2: cars[1].brand,
                    model2: cars[1].model,
                    keywords2: keywordsCar2,
                }),
            })
                .then(res => res.json())
                .then(data => setReviewComparisonText(data.comparison))
                .catch(err => {
                    console.error("AI generation failed:", err);
                    setReviewComparisonText("Could not generate comparison.");
                });
        }
    }, [cars, keywordsCar1, keywordsCar2]);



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
                            {reviewComparisonError ? (
                                <p>{reviewComparisonError}</p>
                            ) : reviewComparisonText ? (
                                <p>{reviewComparisonText}</p>
                            ) : (
                                <p>Loading user review comparison...</p>
                            )}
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
                                    {[
                                        { label: "Engine", field: "engineSpecsTitle" },
                                        { label: "Horsepower", field: "power", higherIsBetter: true },
                                        { label: "Torque", field: "torque", higherIsBetter: true },
                                        { label: "Drive Type", field: "driveType" },
                                        { label: "Gearbox", field: "gearbox" },
                                        { label: "Fuel", field: "fuel" },
                                        { label: "Top Speed", field: "topSpeed", higherIsBetter: true },
                                        { label: "Weight", field: "unladenWeight", higherIsBetter: false },
                                    ].map(({ label, field, higherIsBetter }) => {
                                        const val1 = cars[0][field];
                                        const val2 = cars[1][field];

                                        const extractNumber = (text) => {
                                            if (!text) return null;
                                            const match = text.match(/[\d,.]+/);
                                            return match ? parseFloat(match[0].replace(",", "")) : null;
                                        };

                                        const num1 = extractNumber(val1);
                                        const num2 = extractNumber(val2);

                                        let class1 = "", class2 = "";

                                        if (num1 != null && num2 != null) {
                                            if (higherIsBetter ?? true) {
                                                if (num1 > num2) {
                                                    class1 = "better-spec";
                                                    class2 = "worse-spec";
                                                } else if (num2 > num1) {
                                                    class2 = "better-spec";
                                                    class1 = "worse-spec";
                                                } else {
                                                    class1 = class2 = "equal-spec";
                                                }
                                            } else {
                                                if (num1 < num2) {
                                                    class1 = "better-spec";
                                                    class2 = "worse-spec";
                                                } else if (num2 < num1) {
                                                    class2 = "better-spec";
                                                    class1 = "worse-spec";
                                                } else {
                                                    class1 = class2 = "equal-spec";
                                                }
                                            }
                                        } else if (!num1 && !num2 && val1 && val2) {
                                            // ambele sunt text, dar nu comparabile – le considerăm egale
                                            class1 = class2 = "equal-spec";
                                        } else if (num1 == null && num2 != null) {
                                            class2 = "better-spec";
                                            if (val1) class1 = "worse-spec";
                                        } else if (num2 == null && num1 != null) {
                                            class1 = "better-spec";
                                            if (val2) class2 = "worse-spec";
                                        }

                                        return (
                                            <tr key={label}>
                                                <td>{label}</td>
                                                <td className={class1}>{val1 || "—"}</td>
                                                <td className={class2}>{val2 || "—"}</td>
                                            </tr>
                                        );
                                    })}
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
