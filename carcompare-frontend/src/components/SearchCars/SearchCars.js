import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import './SearchCars.css';
import logoCarCompare from '../../images/logoCarCompare.jpg';

const SearchCars = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const queryParams = new URLSearchParams(location.search);

    const [searchInput, setSearchInput] = useState(queryParams.get("query") || "");
    const searchQuery = queryParams.get("query") || "";

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const initialBrand = queryParams.get("brand") || "";
    const initialModel = queryParams.get("model") || "";
    const initialFuel = queryParams.get("fuel") || "";
    const initialYear = queryParams.get("year") || "";

    const [cars, setCars] = useState([]);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const pageSize = 20;

    const [brands, setBrands] = useState([]);
    const [models, setModels] = useState([]);
    const [fuels, setFuels] = useState([]);
    const [years, setYears] = useState([]);

    const [tempBrand, setTempBrand] = useState(initialBrand);
    const [tempModel, setTempModel] = useState(initialModel);
    const [tempFuel, setTempFuel] = useState(initialFuel);
    const [tempYear, setTempYear] = useState(initialYear);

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

        fetch("http://localhost:8081/api/users/me", {
            credentials: "include"
        })
            .then(res => res.text())
            .then(text => {
                setIsLoggedIn(text.startsWith("Logged in as:"));
            })
            .catch(err => console.error("Session check error:", err));
    }, []);

    useEffect(() => {
        let url = `http://localhost:8081/api/cars/filter?page=${page}&size=${pageSize}`;

        if (searchQuery) {
            url += `&query=${encodeURIComponent(searchQuery)}`;
        } else {
            if (initialBrand) url += `&brand=${encodeURIComponent(initialBrand)}`;
            if (initialModel) url += `&model=${encodeURIComponent(initialModel)}`;
            if (initialFuel) url += `&fuel=${encodeURIComponent(initialFuel)}`;
            if (initialYear) url += `&year=${encodeURIComponent(initialYear)}`;
        }

        fetch(url)
            .then(response => response.json())
            .then(data => {
                setCars(data?.content || []);
                setTotalPages(data?.totalPages || 1);
            })
            .catch(error => console.error("Error fetching cars:", error));
    }, [location.search, page, initialBrand, initialModel, initialFuel, initialYear, searchQuery]);

    const handleLogout = () => {
        fetch("http://localhost:8081/api/users/logout", {
            method: "POST",
            credentials: "include"
        }).then(() => {
            setIsLoggedIn(false);
            window.location.reload();
        });
    };

    const handleSearch = (e) => {
        if (e.key === "Enter" && searchInput.trim() !== "") {
            const queryParams = new URLSearchParams();
            queryParams.set("query", searchInput.trim());

            // Reset filtre
            setTempBrand("");
            setTempModel("");
            setTempFuel("");
            setTempYear("");

            navigate(`/searchcars?${queryParams.toString()}`);
        }
    };

    const applyFilters = () => {
        const queryParams = new URLSearchParams();

        if (tempBrand) queryParams.set("brand", tempBrand);
        if (tempModel) queryParams.set("model", tempModel);
        if (tempFuel) queryParams.set("fuel", tempFuel);
        if (tempYear) queryParams.set("year", tempYear);

        setPage(0);
        navigate(`/searchcars?${queryParams.toString()}`);
    };

    const nextPage = () => {
        if (page < totalPages - 1) setPage(page + 1);
    };

    const prevPage = () => {
        if (page > 0) setPage(page - 1);
    };

    return (
        <div className="sc-search-cars-page">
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
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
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
                    <select value={tempBrand} onChange={(e) => {
                        setTempBrand(e.target.value);
                        setTempModel("");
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
                        value={tempModel}
                        onChange={(e) => setTempModel(e.target.value)}
                        disabled={tempBrand === ""}
                    >
                        <option value="">All</option>
                        {models
                            .filter(model => tempBrand === "" || model.startsWith(tempBrand))
                            .map(model => (
                                <option key={model} value={model}>{model}</option>
                            ))}
                    </select>
                </div>

                <div className="filter-group">
                    <label>Fuel</label>
                    <select value={tempFuel} onChange={(e) => setTempFuel(e.target.value)}>
                        <option value="">All</option>
                        {fuels.map(fuel => (
                            <option key={fuel} value={fuel}>{fuel}</option>
                        ))}
                    </select>
                </div>

                <div className="filter-group">
                    <label>Year</label>
                    <select value={tempYear} onChange={(e) => setTempYear(e.target.value)}>
                        <option value="">All</option>
                        {years.map(year => (
                            <option key={year} value={year}>{year}</option>
                        ))}
                    </select>
                </div>
            </section>

            <div style={{ textAlign: "center", marginTop: "1vh" }}>
                <button className="apply-filters-btn" onClick={applyFilters}>Apply Filters</button>
            </div>

            <main className="sc-search-cars-main">
                {cars.length > 0 ? (
                    cars.map((car) => (
                        <Link to={`/carpage/${car.id}`} key={car.id} className="sc-car-card">
                            <img src={car.firstImageUrl} alt={`${car.brand} ${car.model}`} className="sc-car-image" />
                            <div className="sc-car-info">
                                <h2>{car.model}</h2>
                                <ul>
                                    <li><strong>Engine:</strong> {car.engineSpecsTitle || "N/A"}</li>
                                    <li><strong>Horsepower:</strong> {car.power || "N/A"}</li>
                                    <li><strong>Fuel:</strong> {car.fuel || "N/A"}</li>
                                </ul>
                            </div>
                        </Link>
                    ))
                ) : (
                    <p>Not Found...</p>
                )}
                <div className="pagination">
                    <button onClick={prevPage} disabled={page === 0}>◄</button>
                    <span>Page {page + 1} of {totalPages}</span>
                    <button onClick={nextPage} disabled={page >= totalPages - 1}>►</button>
                </div>
            </main>
        </div>
    );
};

export default SearchCars;
