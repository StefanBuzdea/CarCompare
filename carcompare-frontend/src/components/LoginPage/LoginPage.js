import React, { useState, useEffect } from 'react';
import './LoginPage.css';
import { Link, useNavigate } from 'react-router-dom';
import logoCarCompare from '../../images/logoCarCompare.png';

const LoginPage = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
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
    

    const handleLogin = async (e) => {
        e.preventDefault();

        const response = await fetch("http://localhost:8081/api/users/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, passwordHash: password }),
            credentials: "include"
        });

        const result = await response.text();

        if (result === "Login successful!") {
            alert("Login successful!");
            navigate("/");
        } else {
            alert(result);
        }
    };

    return (
        <div className="login-page">
            <Link to="/">
                <img src={logoCarCompare} alt="Car Compare Logo" className="login-logo" />
            </Link>
            <div className="login-container">
                <h1>Login</h1>
                <form onSubmit={handleLogin}>
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            required
                        />
                    </div>
                    <div className="forgot-password">
                        <Link to="/forgot-password">Forgot your password?</Link>
                    </div>
                    <button type="submit" className="login-btn">Connect</button>
                </form>
                <p className="signup-link">
                    Don't have an account? <a href="/signup">Sign up</a>
                </p>
            </div>
        </div>
    );
};

export default LoginPage;
