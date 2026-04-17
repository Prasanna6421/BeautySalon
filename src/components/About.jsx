import React from 'react';
import { FiScissors, FiUser, FiHeart, FiAward } from 'react-icons/fi';
import { GiLipstick } from 'react-icons/gi';
import imgabout from '../assets/imgabout.avif';
import '../Styles_/About.css';

const About = () => {

    const features = [
        {
            icon: <FiScissors size={28} />,
            title: "Expert Stylists",
            desc: "Certified professionals with artistic vision"
        },
        {
            icon: <GiLipstick size={28} />,
            title: "Premium Products",
            desc: "Luxury brands for ultimate beauty experience"
        },
        {
            icon: <FiUser size={28} />,
            title: "Custom Care",
            desc: "Personalized beauty solutions for you"
        },
        {
            icon: <FiHeart size={28} />,
            title: "Passionate Team",
            desc: "Dedicated to enhancing your natural beauty"
        }
    ];

    return (
        <section id="about" className="about-section">
            <div className="about-container">
                <div className="about-content-wrapper">

                    
                    {/* IMAGE SECTION */}
                    <div className="about-image-wrapper">
                        <div className="about-image-outer">
                            <div className="about-image-inner">
                                <div className="about-image-container">
                                    <img 
                                        src={imgabout} 
                                        alt="About img" 
                                        className="about-image" 
                                    />

                                                                
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {/* CONTENT SECTION */}
                    <div className="about-content">
                        <div className="about-badge-wrapper">
                            <span className="about-badge">
                                <FiAward size={16} />
                                Award Winning Salon
                            </span>
                        </div>

                        <h2 className="about-title">
                            Redefining Beauty Standards
                        </h2>

                        <p className="about-description">
                            At Beauty Salon, we craft experiences that celebrate individuality. Our master stylists combine
                            technical expertise with artistic vision to reveal your most radiant self.
                        </p>

                        {/* FEATURE GRID */}
                        <div className="features-grid">
                            {features.map((feature, index) => (
                                <div key={index} className="feature-card">
                                    <div className="feature-inner">
                                        <div className="feature-icon-wrapper">
                                            {feature.icon}
                                        </div>
                                        <div className="feature-text">
                                            <h5 className="feature-title">
                                                {feature.title}
                                            </h5>
                                            <p className="feature-desc">
                                                {feature.desc}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default About;