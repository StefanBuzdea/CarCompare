import React from 'react';
import './ForgotPassword.css';
import { Link } from 'react-router-dom';
import logoCarCompare from '../../images/logoCarCompare.jpg';

const ForgotPassword = () => {
    return (
        <div className="forgot-password-page">
            <Link to="/">
                <img src={logoCarCompare} alt="Car Compare Logo" className="forgot-password-logo" />
            </Link>
            <div className="forgot-password-container">
                <h1>Reset Password</h1>
                <p>Write the email you want to get the reset link on.</p>
                <form>
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" placeholder="Enter your email" />
                    </div>
                    <button type="submit" className="send-btn">Send</button>
                </form>
            </div>
        </div>
    );
};

export default ForgotPassword;
