import React from 'react';
import './ContactPage.css';
import { Link } from 'react-router-dom';
import logoCarCompare from '../../images/logoCarCompare.jpg';

const ContactPage = () => {
    return (
        <div className="contact-page">
            <Link to="/">
                <img src={logoCarCompare} alt="Car Compare Logo" className="contact-logo" />
            </Link>
            <div className="contact-container">
                <h1>Contact Us</h1>
                <p>Write down your problem and we will come back with an email.</p>
                <form>
                    <div className="form-group">
                        <textarea id="problem" placeholder="Describe your problem" rows="6"></textarea>
                    </div>
                    <button type="submit" className="contact-btn">Send</button>
                </form>
            </div>
        </div>
    );
};

export default ContactPage;
