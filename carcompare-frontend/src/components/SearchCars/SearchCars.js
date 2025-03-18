import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import './SearchCars.css';
import logoCarCompare from '../../images/logoCarCompare.jpg';


const SearchCars = () => {

    // cazul in care userul vine din homepage (filtre)
    const location = useLocation();
    const navigate = useNavigate();
    const queryParams = new URLSearchParams(location.search);

    const [searchInput, setSearchInput] = useState(queryParams.get("query") || ""); 
    // pentru search
    const searchQuery = queryParams.get("query") || "";
    
    // Extragem filtrele din URL
    const initialBrand = queryParams.get("brand") || "";
    const initialModel = queryParams.get("model") || "";
    const initialFuel = queryParams.get("fuel") || "";
    const initialYear = queryParams.get("fromYear") || "";
    // end of case

    const [cars, setCars] = useState([]);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const pageSize = 20; // Numărul de mașini pe pagină

    useEffect(() => {
        fetch(`http://localhost:8081/api/cars?page=${page}&size=${pageSize}`)
            .then(response => response.json())
            .then(data => {
                setCars(data.content);
                setTotalPages(data.totalPages);
            })
            .catch(error => console.error("Error fetching cars:", error));
    }, [page]);

    const [brands, setBrands] = useState([]);
    const [models, setModels] = useState([]);
    const [fuels, setFuels] = useState([]);
    const [years, setYears] = useState([]);

    useEffect(() => {
        fetch("http://localhost:8081/api/cars/filters")
            .then(response => response.json())
            .then(data => {
                setBrands(data.brands);
                setModels(data.models);
                setFuels(data.fuels);
                setYears(data.years);
            })
            .catch(error => console.error("Error fetching filter options:", error));
    }, []);

    const [selectedBrand, setSelectedBrand] = useState(initialBrand);
    const [selectedModel, setSelectedModel] = useState(initialModel);
    const [selectedFuel, setSelectedFuel] = useState(initialFuel);
    const [selectedYear, setSelectedYear] = useState(initialYear);

    // Fetch pentru lista de mașini în funcție de filtre sau căutare
    useEffect(() => {
        let url = `http://localhost:8081/api/cars/filter?page=${page}&size=${pageSize}`;
    
        // Dacă există o căutare, aplicăm doar căutarea
        if (searchQuery) {
            url += `&query=${encodeURIComponent(searchQuery)}`;
        }
    
        // Dacă NU există o căutare, aplicăm filtrele
        if (!searchQuery) {
            if (selectedBrand) url += `&brand=${encodeURIComponent(selectedBrand)}`;
            if (selectedModel) url += `&model=${encodeURIComponent(selectedModel)}`;
            if (selectedFuel) url += `&fuel=${encodeURIComponent(selectedFuel)}`;
            if (selectedYear) url += `&fromYear=${encodeURIComponent(selectedYear)}`;
        }
    
        fetch(url)
            .then(response => response.json())
            .then(data => {
                setCars(data.content);
                setTotalPages(data.totalPages);
            })
            .catch(error => console.error("Error fetching cars:", error));
    }, [page, searchQuery, selectedBrand, selectedModel, selectedFuel, selectedYear]);
    


    const nextPage = () => {
        if (page < totalPages - 1) {
            setPage(page + 1);
        }
    };

    const prevPage = () => {
        if (page > 0) {
            setPage(page - 1);
        }
    };

    const updateFiltersInURL = ({ brand, model, fuel, fromYear }) => {
        const queryParams = new URLSearchParams(location.search);

        queryParams.delete("query"); // Eliminăm căutarea anterioară când aplicăm filtre
    
        if (brand) queryParams.set("brand", brand);
        else queryParams.delete("brand");
    
        if (model) queryParams.set("model", model);
        else queryParams.delete("model");
    
        if (fuel) queryParams.set("fuel", fuel);
        else queryParams.delete("fuel");
    
        if (fromYear) queryParams.set("fromYear", fromYear);
        else queryParams.delete("fromYear");
    
        navigate(`/searchcars?${queryParams.toString()}`);
    };
    

    const handleBrandChange = (e) => {
        setPage(0); // Resetăm pagina la 0
        const newBrand = e.target.value;
        setSelectedBrand(newBrand);
        setSelectedModel(""); // Resetăm modelul când schimbăm brand-ul
        setSearchInput(""); // Resetăm bara de căutare

        updateFiltersInURL({ brand: newBrand, model: "", fuel: selectedFuel, fromYear: selectedYear });
    };
    
    const handleModelChange = (e) => {
        setPage(0); // Resetăm pagina la 0
        const newModel = e.target.value;
        setSelectedModel(newModel);
        setSearchInput(""); // Resetăm bara de căutare

        updateFiltersInURL({ brand: selectedBrand, model: newModel, fuel: selectedFuel, fromYear: selectedYear });
    };
    
    const handleFuelChange = (e) => {
        setPage(0); // Resetăm pagina la 0
        const newFuel = e.target.value;
        setSelectedFuel(newFuel);
        setSearchInput(""); // Resetăm bara de căutare

        updateFiltersInURL({ brand: selectedBrand, model: selectedModel, fuel: newFuel, fromYear: selectedYear });
    };
    
    const handleYearChange = (e) => {
        setPage(0); // Resetăm pagina la 0
        const newYear = e.target.value;
        setSelectedYear(newYear);
        setSearchInput(""); // Resetăm bara de căutare

        updateFiltersInURL({ brand: selectedBrand, model: selectedModel, fuel: selectedFuel, fromYear: newYear });
    };
    
    // Funcția pentru căutare când utilizatorul apasă Enter
    const handleSearch = (e) => {
    if (e.key === "Enter" && searchInput.trim() !== "") {
        const queryParams = new URLSearchParams();

        queryParams.set("query", searchInput.trim());

        // Resetăm toate filtrele la "All"
        setSelectedBrand("");
        setSelectedModel("");
        setSelectedFuel("");
        setSelectedYear("");

        navigate(`/searchcars?${queryParams.toString()}`);
    }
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
                        onKeyDown={handleSearch} // Căutare la Enter
                    />
                </div>
                <div className="auth-buttons">
                    <button className="auth-btn" onClick={() => window.location.href = '/login'}>Login</button>
                    <button className="auth-btn" onClick={() => window.location.href = '/signup'}>Sign Up</button>
                </div>
            </header>

            {/* Filters */}
            <section className="filters">
                <div className="filter-group">
                    <label>Brand</label>
                    <select value={selectedBrand} onChange={handleBrandChange}>
                        <option value="">All</option>
                        {brands && brands.map(brand => (
                            <option key={brand} value={brand}>{brand}</option>
                        ))}
                    </select>
                </div>

                <div className="filter-group">
                    <label>Model</label>
                    <select value={selectedModel} onChange={handleModelChange}>
                        <option value="">All</option>
                        {models && models
                            .filter(model => selectedBrand === "" || model.startsWith(selectedBrand))
                            .map(model => (
                                <option key={model} value={model}>{model}</option>
                            ))}
                    </select>
                </div>

                <div className="filter-group">
                    <label>Fuel</label>
                    <select value={selectedFuel} onChange={handleFuelChange}>
                        <option value="">All</option>
                        {fuels && fuels.map(fuel => (
                            <option key={fuel} value={fuel}>{fuel}</option>
                        ))}
                    </select>
                </div>

                <div className="filter-group">
                    <label>Year</label>
                    <select value={selectedYear} onChange={handleYearChange}>
                        <option value="">All</option>
                        {years && years.map(year => (
                            <option key={year} value={year}>{year}</option>
                        ))}
                    </select>
                </div>
            </section>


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
                {/* Bara de paginare */}
                <div className="pagination">
                    <button onClick={prevPage} disabled={page === 0}>
                        ◄
                    </button>
                    <span>Page {page + 1} of {totalPages}</span>
                    <button onClick={nextPage} disabled={page >= totalPages - 1}>
                        ►
                    </button>
                </div>
            </main>
        </div>
    );
};

export default SearchCars;
