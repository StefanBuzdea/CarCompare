import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import './ComparePage.css';
import logoCarCompare from '../../images/logoCarCompare.jpg';

const ComparePage = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState("");

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const handleSearch = (e) => {
        if (e.key === "Enter" && searchQuery.trim() !== "") {
            navigate(`/searchcars?query=${encodeURIComponent(searchQuery.trim())}`);
        }
    };

    const location = useLocation();
    const prefilled = location.state || {};

    const [allCars, setAllCars] = useState([]);

    // Dropdownuri pentru caseta 1
    const [brand1, setBrand1] = useState("");
    const [model1, setModel1] = useState("");
    const [year1, setYear1] = useState("");

    // Dropdownuri pentru caseta 2
    const [brand2, setBrand2] = useState("");
    const [model2, setModel2] = useState("");
    const [year2, setYear2] = useState("");

    useEffect(() => {
        fetch("http://localhost:8081/api/cars/all")
            .then(res => res.json())
            .then(data => {
                setAllCars(data || []);

                // dacă venim din CarPage și avem date preselectate, le setăm
                if (prefilled.brand && prefilled.model && prefilled.year) {
                    setBrand1(prefilled.brand);
                    setModel1(prefilled.model);
                    setYear1(prefilled.year);
                }
            })
            .catch(err => console.error("Error fetching cars:", err));

        fetch("http://localhost:8081/api/users/me", {
            credentials: "include"
        })
            .then(res => res.text())
            .then(text => {
                setIsLoggedIn(text.startsWith("Logged in as:"));
            })
            .catch(err => console.error("Session check error:", err));
    }, [prefilled.brand, prefilled.model, prefilled.year]);

    const handleLogout = () => {
        fetch("http://localhost:8081/api/users/logout", {
            method: "POST",
            credentials: "include"
        }).then(() => {
            setIsLoggedIn(false);
            window.location.reload();
        });
    };


    const getBrands = () => {
        return [...new Set(allCars.map(car => car.brand))];
    };

    const getModels = (brand) => {
        return [...new Set(allCars
            .filter(car => car.brand === brand)
            .map(car => car.model))];
    };

    const getYears = (brand, model) => {
        const cars = allCars.filter(car => car.brand === brand && car.model === model);
        const years = cars.flatMap(car =>
            car.productionYears ? car.productionYears.split(",").map(y => y.trim()) : []
        );
        return [...new Set(years)].sort();
    };

    return (
        <div className="compare-page">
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

            {/* Main Content */}
            <main className="cmp-compare-main">
                <div className="cmp-compare-container">
                    {/* Casetă 1 */}
                    <div className="cmp-compare-box">
                        <div className="cmp-dropdown-group">
                            <label>Brand</label>
                            <select value={brand1} onChange={(e) => {
                                setBrand1(e.target.value);
                                setModel1("");
                                setYear1("");
                            }}>
                                <option value="">Select Brand</option>
                                {getBrands().map(b => (
                                    <option key={b} value={b}>{b}</option>
                                ))}
                            </select>
                        </div>
                        <div className="cmp-dropdown-group">
                            <label>Model</label>
                            <select
                                value={model1}
                                onChange={(e) => {
                                    setModel1(e.target.value);
                                    setYear1("");
                                }}
                                disabled={!brand1}
                            >
                                <option value="">Select Model</option>
                                {brand1 && getModels(brand1).map(m => (
                                    <option key={m} value={m}>{m}</option>
                                ))}
                            </select>
                        </div>
                        <div className="cmp-dropdown-group">
                            <label>Year</label>
                            <select
                                value={year1}
                                onChange={(e) => setYear1(e.target.value)}
                                disabled={!brand1 || !model1}
                            >
                                <option value="">Select Year</option>
                                {brand1 && model1 && getYears(brand1, model1).map(y => (
                                    <option key={y} value={y}>{y}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Casetă 2 */}
                    <div className="cmp-compare-box">
                        <div className="cmp-dropdown-group">
                            <label>Brand</label>
                            <select value={brand2} onChange={(e) => {
                                setBrand2(e.target.value);
                                setModel2("");
                                setYear2("");
                            }}>
                                <option value="">Select Brand</option>
                                {getBrands().map(b => (
                                    <option key={b} value={b}>{b}</option>
                                ))}
                            </select>
                        </div>
                        <div className="cmp-dropdown-group">
                            <label>Model</label>
                            <select
                                value={model2}
                                onChange={(e) => {
                                    setModel2(e.target.value);
                                    setYear2("");
                                }}
                                disabled={!brand2}
                            >
                                <option value="">Select Model</option>
                                {brand2 && getModels(brand2).map(m => (
                                    <option key={m} value={m}>{m}</option>
                                ))}
                            </select>
                        </div>
                        <div className="cmp-dropdown-group">
                            <label>Year</label>
                            <select
                                value={year2}
                                onChange={(e) => setYear2(e.target.value)}
                                disabled={!brand2 || !model2}
                            >
                                <option value="">Select Year</option>
                                {brand2 && model2 && getYears(brand2, model2).map(y => (
                                    <option key={y} value={y}>{y}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Butonul Compare */}
                <button
                    className="cmp-compare2-btn"
                    onClick={() => {
                        const car1Obj = allCars.find(
                            c => c.brand === brand1 && c.model === model1 && c.productionYears?.includes(year1)
                        );
                        const car2Obj = allCars.find(
                            c => c.brand === brand2 && c.model === model2 && c.productionYears?.includes(year2)
                        );

                        if (!car1Obj || !car2Obj) {
                            alert("Please select valid cars.");
                            return;
                        }

                        navigate("/FinishedCompare", {
                            state: {
                                car1Id: car1Obj.id,
                                car2Id: car2Obj.id
                            }
                        });
                    }}
                >
                    Compare
                </button>

            </main>
        </div>
    );
};

export default ComparePage;
