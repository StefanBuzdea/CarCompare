import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';
import logoCarCompare from '../../images/logoCarCompare.png';

const HomePage = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState("");

    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);

    const [brands, setBrands] = useState([]);
    const [models, setModels] = useState([]);
    const [fuels, setFuels] = useState([]);
    const [years, setYears] = useState([]);

    const [selectedBrand, setSelectedBrand] = useState("");
    const [selectedModel, setSelectedModel] = useState("");
    const [selectedFuel, setSelectedFuel] = useState("");
    const [selectedYear, setSelectedYear] = useState("");

    useEffect(() => {
        fetch("http://localhost:8081/api/cars/filters")
            .then(response => response.json())
            .then(data => {
                setBrands(data.brands || []);
                setModels(data.models || []);
                setFuels(data.fuels || []);
                setYears(data.years || []);
            })
            .catch(error => console.error("Error fetching filter options:", error));

        // Fetch pentru login (ca pana acum, cu text)
        fetch("http://localhost:8081/api/users/me", {
            credentials: "include"
        })
            .then(res => res.text())
            .then(text => {
                setIsLoggedIn(text.startsWith("Logged in as:"));
            })
            .catch(err => console.error("Session check error:", err));

        // Fetch separat pentru admin
        fetch("http://localhost:8081/api/users/session-info", {
            credentials: "include"
        })
            .then(res => res.json())
            .then(data => {
                if (data.isAdmin === true) {
                    setIsAdmin(true);
                } else {
                    setIsAdmin(false);
                }
            })
            .catch(err => {
                console.error("Admin check error:", err);
                setIsAdmin(false);
            });

    }, []);

    const handleLogout = () => {
        fetch("http://localhost:8081/api/users/logout", {
            method: "POST",
            credentials: "include"
        }).then(() => {
            setIsLoggedIn(false);
            setIsAdmin(false);
            window.location.reload();
        });
    };

    const handleSearch = (e) => {
        if (e.key === "Enter" && searchQuery.trim() !== "") {
            navigate(`/searchcars?query=${encodeURIComponent(searchQuery.trim())}`);
        }
    };

    const applyFilters = () => {
        const queryParams = new URLSearchParams();
        if (selectedBrand) queryParams.set("brand", selectedBrand);
        if (selectedModel) queryParams.set("model", selectedModel);
        if (selectedFuel) queryParams.set("fuel", selectedFuel);
        if (selectedYear) queryParams.set("year", selectedYear);

        navigate(`/searchcars?${queryParams.toString()}`);
    };

    return (
        <div className="homepage">
            <header className="header">
                <div className="logo">
                    <img src={logoCarCompare} alt="Car Compare Logo" className="logo-image" />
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

            {/* Filters */}
            <section className="filters">
                <div className="filter-group">
                    <label>Brand</label>
                    <select value={selectedBrand} onChange={(e) => {
                        setSelectedBrand(e.target.value);
                        setSelectedModel(""); // reset model când se schimbă brandul
                    }}>
                        <option value="">All</option>
                        {brands.map(brand => (
                            <option key={brand} value={brand}>{brand}</option>
                        ))}
                    </select>
                </div>

                <div className="filter-group">
                    <label>Model</label>
                    <select
                        value={selectedModel}
                        onChange={(e) => setSelectedModel(e.target.value)}
                        disabled={selectedBrand === ""}
                    >
                        <option value="">All</option>
                        {models
                            .filter(model => selectedBrand === "" || model.startsWith(selectedBrand))
                            .map(model => (
                                <option key={model} value={model}>{model}</option>
                            ))}
                    </select>
                </div>

                <div className="filter-group">
                    <label>Fuel</label>
                    <select value={selectedFuel} onChange={(e) => setSelectedFuel(e.target.value)}>
                        <option value="">All</option>
                        {fuels.map(fuel => (
                            <option key={fuel} value={fuel}>{fuel}</option>
                        ))}
                    </select>
                </div>

                <div className="filter-group">
                    <label>Year</label>
                    <select value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)}>
                        <option value="">All</option>
                        {years.map(year => (
                            <option key={year} value={year}>{year}</option>
                        ))}
                    </select>
                </div>
            </section>

            <button className="apply-filters-btn" onClick={applyFilters}>Apply Filters</button>

            <main className="homepage-main">
                <div className="feature-container">
                    <div className="feature-box compare">
                        <h2>Compare Car</h2>
                        <p><b>Easily compare multiple cars side by side to find the perfect match for your needs.</b></p>
                        <button className="compare-btn" onClick={() => window.location.href = '/comparecars'}>Compare Car</button>
                    </div>
                    <div className="feature-box search">
                        <h2>Find Car</h2>
                        <p><b>Upload an image to instantly find similar cars based on design and features.</b></p>
                        <button className="findByImage-btn" onClick={() => window.location.href = '/findcarbyimage'}>Find Car by Image</button>
                    </div>
                </div>

                {isLoggedIn && (
                    <div className="home-contact-button-wrapper">
                        <button className="home-contact-btn" onClick={() => navigate('/contact')}>Contact</button>
                        {isAdmin && (
                            <button className="home-admin-btn" onClick={() => navigate('/adminpage')}>Admin</button>
                        )}
                    </div>
                )}
            </main>
        </div>
    );
};

export default HomePage;
