import React, { useState } from 'react';
import './ContactPage.css';
import { Link } from 'react-router-dom';
import logoCarCompare from '../../images/logoCarCompare.jpg';

const ContactPage = () => {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const response = await fetch("http://localhost:8081/api/users/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ email, message })
        });

        const text = await response.text();
        alert(text); // ex: "Your message was sent successfully!"
        setMessage("");
        setEmail("");
    };

    return (
        <div className="contact-page">
            <Link to="/">
                <img src={logoCarCompare} alt="Car Compare Logo" className="contact-logo" />
            </Link>
            <div className="contact-container">
                <h1>Contact Us</h1>
                <p>Write down your problem and we will come back with an email.</p>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <input
                            type="email"
                            placeholder="Your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <textarea
                            id="problem"
                            placeholder="Describe your problem"
                            rows="6"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="contact-btn">Send</button>
                </form>
            </div>
        </div>
    );
};

export default ContactPage;
