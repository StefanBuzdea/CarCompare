import React, { useState, useEffect } from 'react';
import './ForgotPassword.css';
import { Link, useNavigate } from 'react-router-dom';
import logoCarCompare from '../../images/logoCarCompare.jpg';

const ForgotPassword = () => {
    const [email, setEmail] = useState("");

    const navigate = useNavigate();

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
    

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch("http://localhost:8081/api/users/forgot-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });

            const text = await response.text();
            alert(text); // ex: "Password reset link sent!"
        } catch (error) {
            alert("An error occurred. Please try again.");
            console.error("Forgot password error:", error);
        }
    };

    return (
        <div className="forgot-password-page">
            <Link to="/">
                <img src={logoCarCompare} alt="Car Compare Logo" className="forgot-password-logo" />
            </Link>
            <div className="forgot-password-container">
                <h1>Reset Password</h1>
                <p>Write the email you want to get the reset link on.</p>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="send-btn">Send</button>
                </form>
            </div>
        </div>
    );
};

export default ForgotPassword;
