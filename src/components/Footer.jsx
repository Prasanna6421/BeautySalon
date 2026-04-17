import React from 'react';
import '../Styles_/Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-grid">
                    
                    <div className="footer-brand">
                        <h1 className="footer-logo">
                            BeautySalon
                        </h1>
                        <p className="footer-description">
                            Discover your natural glow with our premium beauty treatments and expert care.
                        </p>
                    </div>

                    <div className="footer-hours">
                        <h5 className="footer-heading">Opening Hours</h5>
                        <ul className="footer-list">
                            <li className="footer-list-item">
                                <strong>Monday-Friday</strong> 9AM - 7PM
                            </li>
                            <li className="footer-list-item">
                                <strong>Saturday</strong> 10AM - 8PM
                            </li>
                            <li className="footer-list-item">
                                <strong>Sunday</strong> Closed
                            </li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h5 className="footer-heading">Explore</h5>
                        <ul className="footer-list">
                            <li><a className="footer-link" href="#home">Home</a></li>
                            <li><a className="footer-link" href="#about">About</a></li>
                            <li><a className="footer-link" href="#services">Services</a></li>
                            <li><a className="footer-link" href="#contact">Book Appointment</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;