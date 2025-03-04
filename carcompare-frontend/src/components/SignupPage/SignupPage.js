import React from 'react';
import './SignupPage.css';
import { Link } from 'react-router-dom';
import logoCarCompare from '../../images/logoCarCompare.jpg';

const SignUpPage = () => {
    return (
        <div className="signup-page">
            <Link to="/">
                <img src={logoCarCompare} alt="Car Compare Logo" className="signup-logo" />
            </Link>
            <div className="signup-container">
                <h1>Sign Up</h1>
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
                    <div className="form-group">
                        <label htmlFor="confirmPassword">Confirm Password</label>
                        <input type="password" id="confirmPassword" placeholder="Confirm your password" />
                    </div>
                    <button type="submit" className="signup-btn">Register</button>
                </form>
            </div>
        </div>
    );
};

export default SignUpPage;
