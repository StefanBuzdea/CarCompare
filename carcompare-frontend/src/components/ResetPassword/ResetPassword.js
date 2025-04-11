import React, { useState, useEffect } from 'react';
import './ResetPassword.css';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import logoCarCompare from '../../images/logoCarCompare.jpg';

const ResetPassword = () => {
    const [newPass, setNewPass] = useState("");
    const [confirmPass, setConfirmPass] = useState("");
    const location = useLocation();
    const navigate = useNavigate();
    const token = new URLSearchParams(location.search).get("token");

    useEffect(() => {
        const checkSession = async () => {
            const res = await fetch("http://localhost:8081/api/users/session-info", {
                credentials: "include"
            });
            const data = await res.json();
    
            if (data.username) {
                alert("You are already logged in.");
                navigate("/");
            }
        };
    
        checkSession();
    }, [navigate]);
    

    const validatePassword = (password) => {
        const regex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\\[\]{};':"|,.<>/?]).{8,}$/;
        return regex.test(password);
    };    

    const handleReset = async (e) => {
        e.preventDefault();

        if (!validatePassword(newPass)) {
            alert("Password must be at least 8 characters and include at least one uppercase letter, one digit, and one special character.");
            return;
        }    

        if (newPass !== confirmPass) {
            alert("Passwords do not match!");
            return;
        }

        try {
            const res = await fetch(`http://localhost:8081/api/users/reset-password?token=${token}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ password: newPass }),
            });

            const text = await res.text();
            alert(text); // ex: "Password successfully reset!"
            navigate("/");
        } catch (error) {
            alert("Something went wrong.");
            console.error("Reset error:", error);
        }
    };

    return (
        <div className="reset-password-page">
            <Link to="/">
                <img src={logoCarCompare} alt="Car Compare Logo" className="reset-password-logo" />
            </Link>
            <div className="reset-password-container">
                <h1>Reset Your Password</h1>
                <form onSubmit={handleReset}>
                    <div className="form-group">
                        <label htmlFor="newPassword">New Password</label>
                        <input
                            type="password"
                            id="newPassword"
                            placeholder="Enter new password"
                            value={newPass}
                            onChange={(e) => setNewPass(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="confirmNewPassword">Confirm New Password</label>
                        <input
                            type="password"
                            id="confirmNewPassword"
                            placeholder="Confirm new password"
                            value={confirmPass}
                            onChange={(e) => setConfirmPass(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="reset-btn">Reset</button>
                </form>
            </div>
        </div>
    );
};

export default ResetPassword;
