import React from 'react';
import { Link } from 'react-router-dom';
import './SearchCars.css';
import logoCarCompare from '../../images/logoCarCompare.jpg';

const cars = [
    {
        brand: "AC",
        model: "AC 428 Convertible",
        image_url: "https://s1.cdn.autoevolution.com/images/gallery/ac-428-convertible-1966-7054_1.jpg",
        specifications: {
            engine: "7.0L V8",
            horsepower: "350 HP",
            fuel: "Gasoline",
            top_speed: "174 mph"
        }
    },
    {
        brand: "ACURA",
        model: "ACURA MDX",
        image_url: "https://s1.cdn.autoevolution.com/images/gallery/acura-mdx-2021-6991_15.jpg",
        specifications: {
            engine: "3.5L V6",
            horsepower: "290 HP",
            fuel: "Gasoline",
            top_speed: "130 mph"
        }
    },
    {
        brand: "ACURA",
        model: "ACURA MDX ASpec",
        image_url: "https://s1.cdn.autoevolution.com/images/gallery/ACURA-MDX-A-Spec-6304_1.jpg",
        specifications: {
            engine: "3.5L V6",
            horsepower: "290 HP",
            fuel: "Gasoline",
            top_speed: "130 mph"
        }
    },
    {
        brand: "ACURA",
        model: "ACURA MDX",
        image_url: "https://s1.cdn.autoevolution.com/images/gallery/ACURA-MDX-4836_1.jpg",
        specifications: {
            engine: "3.5L V6",
            horsepower: "294 HP",
            fuel: "Gasoline",
            top_speed: "130 mph"
        }
    },
    {
        brand: "ACURA",
        model: "ACURA MDX",
        image_url: "https://s1.cdn.autoevolution.com/images/gallery/ACURAMDX-4382_1.jpg",
        specifications: {
            engine: "3.7L V6",
            horsepower: "300 HP",
            fuel: "Gasoline",
            top_speed: "137 mph"
        }
    },
    {
        brand: "ACURA",
        model: "ACURA MDX",
        image_url: "https://s1.cdn.autoevolution.com/images/gallery/ACURAMDX-1422_1.jpg",
        specifications: {
            engine: "3.7L V6",
            horsepower: "300 HP",
            fuel: "Gasoline",
            top_speed: "130 mph"
        }
    },
    {
        brand: "ACURA",
        model: "ACURA MDX",
        image_url: "https://s1.cdn.autoevolution.com/images/gallery/ACURAMDX-1247_4.jpg",
        specifications: {
            engine: "3.5L V6",
            horsepower: "240 HP",
            fuel: "Gasoline",
            top_speed: "130 mph"
        }
    },
    {
        brand: "ACURA",
        model: "ACURA RDX",
        image_url: "https://s1.cdn.autoevolution.com/images/gallery/acura-rdx-2021-7172_20.jpg",
        specifications: {
            engine: "2.0L VTEC",
            horsepower: "272 HP",
            fuel: "Gasoline",
            top_speed: "130 mph"
        }
    },
    {
        brand: "ACURA",
        model: "ACURA RDX",
        image_url: "https://s1.cdn.autoevolution.com/images/gallery/ACURA-RDX-6303_18.jpg",
        specifications: {
            engine: "2.0L Turbo",
            horsepower: "275 HP",
            fuel: "Gasoline",
            top_speed: "130 mph"
        }
    },
    {
        brand: "ACURA",
        model: "ACURA RDX",
        image_url: "https://s1.cdn.autoevolution.com/images/gallery/ACURA-RDX-6078_11.jpg",
        specifications: {
            engine: "3.5L V6",
            horsepower: "279 HP",
            fuel: "Gasoline",
            top_speed: "130 mph"
        }
    }
];

const SearchCars = () => {
    return (
        <div className="sc-search-cars-page">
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
                    <button className="auth-btn" onClick={() => window.location.href = '/login'}>Login</button>
                    <button className="auth-btn" onClick={() => window.location.href = '/signup'}>Sign Up</button>
                </div>
            </header>

            {/* Filters */}
            <section className="filters">
                <div className="filter-group">
                    <label>Brand</label>
                    <select>
                        <option value="volkswagen">Volkswagen</option>
                        <option value="audi">Audi</option>
                        <option value="mercedes">Mercedes</option>
                    </select>
                </div>
                <div className="filter-group">
                    <label>Model</label>
                    <select>
                        <option value="passat">Passat</option>
                        <option value="cc">Cc</option>
                        <option value="tiguan">Tiguan</option>
                    </select>
                </div>
                <div className="filter-group">
                    <label>Year</label>
                    <select>
                        <option value="2015">2015</option>
                        <option value="2016">2016</option>
                        <option value="2017">2017</option>
                    </select>
                </div>
                <div className="filter-group">
                    <label>Color</label>
                    <select>
                        <option value="red">Red</option>
                        <option value="blue">Blue</option>
                        <option value="black">Black</option>
                    </select>
                </div>
                <div className="filter-group">
                    <label>Engine</label>
                    <select>
                        <option value="diesel">Diesel</option>
                        <option value="petrol">Petrol</option>
                        <option value="electric">Electric</option>
                    </select>
                </div>
            </section>

            <main className="sc-search-cars-main">
                {cars.map((car, index) => (
                    <Link to={`/carpage/`} className="sc-car-card">
                        <img src={car.image_url} alt={`${car.brand} ${car.model}`} className="sc-car-image" />
                        <div className="sc-car-info">
                            <h2>{car.model}</h2>
                            <ul>
                                <li><strong>Engine:</strong> {car.specifications.engine}</li>
                                <li><strong>Horsepower:</strong> {car.specifications.horsepower}</li>
                                <li><strong>Fuel:</strong> {car.specifications.fuel}</li>
                            </ul>
                        </div>
                    </Link>
                
                ))}
            </main>
        </div>
    );
};

export default SearchCars;
