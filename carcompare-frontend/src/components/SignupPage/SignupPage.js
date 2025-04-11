import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './SignupPage.css';
import { Link } from 'react-router-dom';
import logoCarCompare from '../../images/logoCarCompare.jpg';

const SignUpPage = () => {

    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [message, setMessage] = useState("");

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
    

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validatePassword(password)) {
            setMessage("Password must be at least 8 characters and include at least one uppercase letter, one digit, and one special character.");
            return;
        }
    
        if (password !== confirmPassword) {
            setMessage("Passwords do not match!");
            return;
        }
    
        const response = await fetch("http://localhost:8081/api/users/signup", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, email, passwordHash: password }),
            credentials: "include"
        });
    
        const text = await response.text();
    
        if (text === "User registered successfully!") {
            alert("User registered successfully!");
            navigate("/");
        } else {
            setMessage(text); // Ex:  already registered
        }
    };
    

    return (
        <div className="signup-page">
            <Link to="/">
                <img src={logoCarCompare} alt="Car Compare Logo" className="signup-logo" />
            </Link>
            <div className="signup-container">
                <h1>Sign Up</h1>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="username">Username</label>
                        <input type="text" id="username" value={username} onChange={(e) => setUsername(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="confirmPassword">Confirm Password</label>
                        <input type="password" id="confirmPassword" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
                    </div>
                    <button type="submit" className="signup-btn">Register</button>
                    {message && <p>{message}</p>}
                </form>

            </div>
        </div>
    );
};

export default SignUpPage;
