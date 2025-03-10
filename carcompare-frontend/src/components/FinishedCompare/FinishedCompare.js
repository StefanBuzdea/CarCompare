import React from 'react';
import './FinishedCompare.css';
import logoCarCompare from '../../images/logoCarCompare.jpg';

const cars = [
    {
        brand: "AC",
        model: "AC 428 Convertible",
        image_url: "https://s1.cdn.autoevolution.com/images/gallery/ac-428-convertible-1966-7054_1.jpg",
        specifications: {
            engine: "7.0L V8",
            horsepower: "350 HP",
            torque: "462 lb-ft @ 2800 RPM",
            transmission: "3-speed automatic",
            drive: "Rear Wheel Drive",
            fuel: "Gasoline",
            weight: "3143 lbs (1426 kg)",
            length: "174 in (4420 mm)",
            width: "67 in (1702 mm)",
            height: "51 in (1295 mm)",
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
            torque: "267 lb-ft @ 4700 RPM",
            transmission: "10-speed automatic",
            drive: "Front Wheel Drive",
            fuel: "Gasoline",
            weight: "4271 lbs (1937 kg)",
            length: "198.4 in (5039 mm)",
            width: "78.7 in (1999 mm)",
            height: "67.1 in (1704 mm)",
            top_speed: "130 mph"
        }
    }
];

const FinishedCompare = () => {
    const handleCarClick = () => {
        window.location.href = '/carpage'; // Navigare către pagina carpage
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
                    <input type="text" className="search-bar" placeholder="Search cars..." />
                </div>
                <div className="auth-buttons">
                    <button className="auth-btn" onClick={() => window.location.href = '/login'}>Login</button>
                    <button className="auth-btn" onClick={() => window.location.href = '/signup'}>Sign Up</button>
                </div>
            </header>

            {/* Main Content */}
            <main className="fin-main">
                {/* Image Comparison */}
                <section className="fin-image-comparison">
                    {cars.map((car, index) => (
                        <div key={index} className="fin-car-box">
                            <img 
                                src={car.image_url} 
                                alt={car.model} 
                                className="fin-car-image" 
                                onClick={handleCarClick}
                            />
                            <h3 className="fin-car-title" onClick={handleCarClick}>{car.model}</h3>
                        </div>
                    ))}
                </section>

                {/* User Review Section */}
                <section className="fin-user-review">
                    <h2>Based on User Review</h2>
                    <p>
                        The {cars[0].brand} {cars[0].model} is a luxurious grand touring convertible, featuring a powerful {cars[0].specifications.engine}
                        that delivers {cars[0].specifications.horsepower}. It boasts a timeless design and unmatched road presence.
                        In contrast, the {cars[1].brand} {cars[1].model} is a modern, high-performance SUV focused on technology, comfort, and safety. 
                        With a {cars[1].specifications.engine} generating {cars[1].specifications.horsepower}, it ensures a smooth ride with practical functionality.
                        While the {cars[0].model} excels in vintage aesthetics and performance, the {cars[1].model} is the ultimate blend of utility and luxury.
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
                            {Object.keys(cars[0].specifications).map((key, index) => (
                                <tr key={index}>
                                    <td>{key.replace(/_/g, ' ')}</td>
                                    <td>{cars[0].specifications[key]}</td>
                                    <td>{cars[1].specifications[key]}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>

                {/* Compare Other Cars Button */}
                <div className="fin-button-container">
                    <button className="fin-compare-btn" onClick={() => window.location.href = '/comparecars'}>
                        Compare Other Cars
                    </button>
                </div>
            </main>
        </div>
    );
};

export default FinishedCompare;
