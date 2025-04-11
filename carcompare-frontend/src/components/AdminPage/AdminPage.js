import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './AdminPage.css';
import logoCarCompare from '../../images/logoCarCompare.jpg';

const AdminPage = () => {
    const [showPopup, setShowPopup] = useState(false);
    const [formData, setFormData] = useState({
        productionYear: '',
        brand: '',
        model: '',
        engineSpecs: '',
        cylinders: '',
        displacement: '',
        power: '',
        torque: '',
        fuel: '',
        driveType: '',
        gearbox: '',
        length: '',
        width: '',
        height: '',
        images: []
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

    const handleImageUpload = (e) => {
        const files = Array.from(e.target.files);
        setFormData({ ...formData, images: [...formData.images, ...files] });
    };

    const removeImage = (index) => {
        const updatedImages = formData.images.filter((_, i) => i !== index);
        setFormData({ ...formData, images: updatedImages });
    };

    const isFormValid = Object.values(formData).every(value =>
        Array.isArray(value) ? value.length > 0 : value.trim() !== ''
    );

    const handleSubmit = () => {
        if (isFormValid) {
            console.log("Car added:", formData);
            setShowPopup(false);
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
                            <label>Upload Images</label>
                            <input type="file" multiple accept="image/*" onChange={handleImageUpload} />
                            <div className="ap-image-preview">
                                {formData.images.map((image, index) => (
                                    <div key={index} className="ap-image-container">
                                        <img src={URL.createObjectURL(image)} alt="Car" className="ap-preview-img" />
                                        <button className="ap-remove-img-btn" onClick={() => removeImage(index)}>X</button>
                                    </div>
                                ))}
                            </div>
                        </div>
                        {[
                            "ProductionYear", "Brand", "Model", "Engine Specs", "Cylinders", "Displacement",
                            "Power", "Torque", "Fuel", "DriveType", "Gearbox", "Length", "Width", "Height"
                        ].map(field => (
                            <div className="form-group" key={field}>
                                <label>{field.replace(/([A-Z])/g, ' $1').trim()}</label>
                                <input
                                    type="text"
                                    name={field}
                                    value={formData[field]}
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
