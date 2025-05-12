import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './AdminPage.css';
import logoCarCompare from '../../images/logoCarCompare.png';

const AdminPage = () => {
    const [showPopup, setShowPopup] = useState(false);
    const [formData, setFormData] = useState({
        productionYear: '',
        brand: '',
        model: '',
        engineSpecsTitle: '',
        cylinders: '',
        displacement: '',
        power: '',
        torque: '',
        fuel: '',
        topSpeed: '',
        unladenWeight: '',
        length: '',
        width: '',
        height: '',
        driveType: '',
        gearbox: '',
        imageUrls: ''
    });

    const navigate = useNavigate();
    const [allowed, setAllowed] = useState(false);

    useEffect(() => {
        const checkSession = async () => {
            try {
                const res = await fetch("http://localhost:8081/api/users/session-info", {
                    credentials: "include",
                });
                const data = await res.json();
                if (!data.username || data.isAdmin !== true) {
                    alert("You don't have access to this page.");
                    navigate("/");
                } else {
                    setAllowed(true);
                }
            } catch (err) {
                console.error("Error checking session", err);
                navigate("/");
            }
        };
        checkSession();
    }, [navigate]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const isFormValid = Object.values(formData).every(value =>
        Array.isArray(value) ? value.length > 0 : value.trim() !== ''
    );

    const handleSubmit = async () => {
        if (isFormValid) {
            try {
                const payload = {
                    brand: formData.brand,
                    model: formData.model,
                    productionYears: formData.productionYear,
                    fromYear: parseInt(formData.productionYear),
                    toYear: parseInt(formData.productionYear),
                    engineSpecsTitle: formData.engineSpecsTitle,
                    cylinders: formData.cylinders,
                    displacement: formData.displacement,
                    power: formData.power,
                    torque: formData.torque,
                    fuel: formData.fuel,
                    topSpeed: formData.topSpeed,
                    unladenWeight: formData.unladenWeight,
                    length: formData.length,
                    width: formData.width,
                    height: formData.height,
                    driveType: formData.driveType,
                    gearbox: formData.gearbox,
                    imageUrls: formData.imageUrls,
                    title: `${formData.brand} ${formData.model} ${formData.productionYear}`
                };

                const response = await fetch("http://localhost:8081/api/cars/add", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    credentials: "include",
                    body: JSON.stringify(payload)
                });

                const message = await response.text();
                alert(message);
                setShowPopup(false);
                window.location.reload();
            } catch (err) {
                console.error("Error adding car", err);
            }
        }
    };

    if (!allowed) return null;

    return (
        <div className="admin-page">
            <Link to="/">
                <img src={logoCarCompare} alt="Car Compare Logo" className="admin-logo" />
            </Link>
            <div className="admin-container">
                <h1>Admin Panel</h1>
                <div className="ap-admin-buttons">
                    <button className="ap-admin-btn" onClick={() => setShowPopup(true)}>Add Car</button>
                    <button className="ap-admin-btn" onClick={() => navigate('/searchcars')}>Delete Car</button>
                </div>
            </div>

            {showPopup && (
                <div className="ap-popup-overlay">
                    <div className="ap-popup-content">
                        <h2>Add a Car</h2>
                        <div className="form-group">
                            <label>Image URLs (comma-separated)</label>
                            <textarea
                                name="imageUrls"
                                value={formData.imageUrls}
                                onChange={handleInputChange}
                                placeholder="https://link1.jpg, https://link2.jpg"
                                rows="4"
                                style={{ resize: "vertical" }}
                            />
                        </div>

                        {[
                            "productionYear", "brand", "model", "engineSpecsTitle", "cylinders", "displacement",
                            "power", "torque", "fuel", "topSpeed", "unladenWeight", "length",
                            "width", "height", "driveType", "gearbox"
                        ].map((field) => (
                            <div className="form-group" key={field}>
                                <label>{field.replace(/([A-Z])/g, ' $1').trim()}</label>
                                <input
                                    type="text"
                                    name={field}
                                    value={formData[field] || ''}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                        ))}

                        <div className="ap-popup-buttons">
                            <button className="ap-admin-btn" disabled={!isFormValid} onClick={handleSubmit}>
                                Add Car
                            </button>
                            <button className="ap-close-btn" onClick={() => setShowPopup(false)}>Close</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminPage;
