import React from 'react';
import './HomePage.css';
import logoCarCompare from '../../images/logoCarCompare.jpg';

const HomePage = () => {
    return (
        <div className="homepage">
            {/* Header */}
            <header className="header">
                <div className="logo">
                    <img src={logoCarCompare} alt="Car Compare Logo" className="logo-image" />
                </div>
                <div className="search-container">
                    <input type="text" className="search-bar" placeholder="Search cars..." />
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
