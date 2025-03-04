import React from 'react';
import './LoginPage.css';
import { Link } from 'react-router-dom';
import logoCarCompare from '../../images/logoCarCompare.jpg';

const LoginPage = () => {
    return (
        <div className="login-page">
            <Link to="/"> {}
                <img src={logoCarCompare} alt="Car Compare Logo" className="login-logo" />
            </Link>
            <div className="login-container">
                <h1>Login</h1>
                <form>
                    <div className="form-group">
                        <label htmlFor="username">Username</label>
                        <input type="text" id="username" placeholder="Enter your username" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" placeholder="Enter your email" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input type="password" id="password" placeholder="Enter your password" />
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
