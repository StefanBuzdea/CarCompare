import React, { useState } from 'react';
import './ComparePage.css';
import logoCarCompare from '../../images/logoCarCompare.jpg';

const ComparePage = () => {
    const [showPopup, setShowPopup] = useState(false);

    const handleCompareClick = () => {
        setShowPopup(true);
    };

    const handleClosePopup = () => {
        setShowPopup(false);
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
                    <input type="text" className="search-bar" placeholder="Search cars..." />
                </div>
                <div className="auth-buttons">
                    <button className="auth-btn" onClick={() => window.location.href = '/login'}>Login</button>
                    <button className="auth-btn" onClick={() => window.location.href = '/signup'}>Sign Up</button>
                </div>
            </header>

            {/* Main Content */}
            <main className="cmp-compare-main">
                <div className="cmp-compare-container">
                    {/* Casetă 1 */}
                    <div className="cmp-compare-box">
                        <div className="cmp-dropdown-group">
                            <label>Brand</label>
                            <select>
                                <option value="volkswagen">Volkswagen</option>
                                <option value="audi">Audi</option>
                                <option value="mercedes">Mercedes</option>
                            </select>
                        </div>
                        <div className="cmp-dropdown-group">
                            <label>Model</label>
                            <select>
                                <option value="passat">Passat</option>
                                <option value="cc">Cc</option>
                                <option value="tiguan">Tiguan</option>
                            </select>
                        </div>
                        <div className="cmp-dropdown-group">
                            <label>Year</label>
                            <select>
                                <option value="2015">2015</option>
                                <option value="2016">2016</option>
                                <option value="2017">2017</option>
                            </select>
                        </div>
                    </div>

                    {/* Casetă 2 */}
                    <div className="cmp-compare-box">
                        <div className="cmp-dropdown-group">
                            <label>Brand</label>
                            <select>
                                <option value="volkswagen">Volkswagen</option>
                                <option value="audi">Audi</option>
                                <option value="mercedes">Mercedes</option>
                            </select>
                        </div>
                        <div className="cmp-dropdown-group">
                            <label>Model</label>
                            <select>
                                <option value="passat">Passat</option>
                                <option value="cc">Cc</option>
                                <option value="tiguan">Tiguan</option>
                            </select>
                        </div>
                        <div className="cmp-dropdown-group">
                            <label>Year</label>
                            <select>
                                <option value="2015">2015</option>
                                <option value="2016">2016</option>
                                <option value="2017">2017</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Butonul Compare */}
                <button className="cmp-compare2-btn" onClick={handleCompareClick}>Compare</button>

                {/* Popout */}
                {showPopup && (
                    <div className="cmp-popout">
                        <div className="cmp-popout-content">
                            <button className="cmp-close-btn" onClick={handleClosePopup}>×</button>
                        </div>
                    </div>
                )}
            </main>

        </div>
    );
};

export default ComparePage;