import React from 'react';
import './ResetPassword.css';
import { Link } from 'react-router-dom';
import logoCarCompare from '../../images/logoCarCompare.jpg';

const ResetPassword = () => {
    return (
        <div className="reset-password-page">
            <Link to="/">
                <img src={logoCarCompare} alt="Car Compare Logo" className="reset-password-logo" />
            </Link>
            <div className="reset-password-container">
                <h1>Reset Your Password</h1>
                <form>
                    <div className="form-group">
                        <label htmlFor="newPassword">New Password</label>
                        <input type="password" id="newPassword" placeholder="Enter new password" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="confirmNewPassword">Confirm New Password</label>
                        <input type="password" id="confirmNewPassword" placeholder="Confirm new password" />
                    </div>
                    <button type="submit" className="reset-btn">Reset</button>
                </form>
            </div>
        </div>
    );
};

export default ResetPassword;
