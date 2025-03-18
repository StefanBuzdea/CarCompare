import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';
import logoCarCompare from '../../images/logoCarCompare.jpg';

const HomePage = () => {

    const navigate = useNavigate();

    //pentru search (cu search bar)
    const [searchQuery, setSearchQuery] = useState("");

    const handleSearch = (e) => {
        if (e.key === "Enter" && searchQuery.trim() !== "") {
            navigate(`/searchcars?query=${encodeURIComponent(searchQuery.trim())}`);
        }
    };
    // end of case search

    const [brands, setBrands] = useState([]);
    const [models, setModels] = useState([]);
    const [fuels, setFuels] = useState([]);
    const [years, setYears] = useState([]);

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
    }, []);

    const handleFilterChange = (filterType, value) => {
        const queryParams = new URLSearchParams();
        if (filterType === "brand") queryParams.set("brand", value);
        if (filterType === "model") queryParams.set("model", value);
        if (filterType === "fuel") queryParams.set("fuel", value);
        if (filterType === "year") queryParams.set("fromYear", value);

        navigate(`/searchcars?${queryParams.toString()}`);
    };

    return (
        <div className="homepage">
            {/* Header */}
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
                    <button className="auth-btn" onClick={() => window.location.href = '/login'} >Login</button>
                    <button className="auth-btn" onClick={() => window.location.href = '/signup'}>Sign Up</button>
                </div>
            </header>

            {/* Filters */}
            <section className="filters">
                <div className="filter-group">
                    <label>Brand</label>
                    <select onChange={(e) => handleFilterChange("brand", e.target.value)}>
                        <option value="">All</option>
                        {brands.map(brand => (
                            <option key={brand} value={brand}>{brand}</option>
                        ))}
                    </select>
                </div>
                <div className="filter-group">
                    <label>Model</label>
                    <select onChange={(e) => handleFilterChange("model", e.target.value)}>
                        <option value="">All</option>
                        {models.map(model => (
                            <option key={model} value={model}>{model}</option>
                        ))}
                    </select>
                </div>
                <div className="filter-group">
                    <label>Fuel</label>
                    <select onChange={(e) => handleFilterChange("fuel", e.target.value)}>
                        <option value="">All</option>
                        {fuels.map(fuel => (
                            <option key={fuel} value={fuel}>{fuel}</option>
                        ))}
                    </select>
                </div>
                <div className="filter-group">
                    <label>Year</label>
                    <select onChange={(e) => handleFilterChange("year", e.target.value)}>
                        <option value="">All</option>
                        {years.map(year => (
                            <option key={year} value={year}>{year}</option>
                        ))}
                    </select>
                </div>
            </section>

            {/* Main Content */}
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
            </main>
        </div>
    );
};

export default HomePage;
