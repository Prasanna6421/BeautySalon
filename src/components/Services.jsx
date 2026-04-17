import React, { useState } from "react";

import { animateScroll as scroll } from "react-scroll";
import {
  GiFlowerTwirl,
  GiLipstick,
  GiMirrorMirror,
  GiSpray,
} from "react-icons/gi";
import { FaSpa, FaSmile } from "react-icons/fa";
import { MdFace, MdOutlineSelfImprovement } from "react-icons/md";
import "../Styles_/Services.css";

import LuxuryFacial from "../assets/LFT.jpg";
import HairStyling from "../assets/HSC.jpg";
import BodyMassage from "../assets/FBM.jpg";
import BridalMakeup from "../assets/BM.jpg";
import Manicure from "../assets/MP.jpg";
import LaserHairRemoval from "../assets/LHR.jpg";
import Microblading from "../assets/MB.jpg";
import BodyScrub from "../assets/BSW.jpg";

const Services = () => {
  const [showAll, setShowAll] = useState(false);

  const services = [
    {
      id: 1,
      title: "Luxury Facial Therapy",
      price: "$450",
      image: LuxuryFacial,
      tags: ["Skincare", "Relaxation"],
      description:
        "Premium facial treatment with organic products and hot stone therapy",
      icon: <MdFace size={28} color="#d97706" />,
    },
    {
      id: 2,
      title: "Hair Styling & Coloring",
      price: "$150",
      image: HairStyling,
      tags: ["Haircare", "Styling"],
      description:
        "Expert color matching and precision cutting with top-tier products",
      icon: <GiMirrorMirror size={28} color="#d97706" />,
    },
    {
      id: 3,
      title: "Full Body Massage",
      price: "$250",
      image: BodyMassage,
      tags: ["Spa", "Wellness"],
      description:
        "Aromatherapy massage combining Swedish and deep tissue techniques",
      icon: <FaSpa size={28} color="#d97706" />,
    },
    {
      id: 4,
      title: "Bridal Makeup",
      price: "$300",
      image: BridalMakeup,
      tags: ["Makeup", "Special Events"],
      description:
        "Professional bridal makeup with long-lasting, photo-friendly products",
      icon: <GiLipstick size={28} color="#d97706" />,
    },
    {
      id: 5,
      title: "Manicure & Pedicure",
      price: "$100",
      image: Manicure,
      tags: ["Nails", "Care"],
      description: "Luxurious nail treatment with paraffin wax and massage",
      icon: <GiFlowerTwirl size={28} color="#d97706" />,
    },
    {
      id: 6,
      title: "Laser Hair Removal",
      price: "$200",
      image: LaserHairRemoval,
      tags: ["Permanent", "Treatment"],
      description: "Advanced laser technology for smooth, hair-free skin",
      icon: <GiSpray size={28} color="#d97706" />,
    },
    {
      id: 7,
      title: "Microblading",
      price: "$400",
      image: Microblading,
      tags: ["Eyebrows", "Semi-Permanent"],
      description:
        "Natural-looking eyebrow enhancement with micro-pigmentation",
      icon: <MdOutlineSelfImprovement size={28} color="#d97706" />,
    },
    {
      id: 8,
      title: "Body Scrub & Wrap",
      price: "$400",
      image: BodyScrub,
      tags: ["Detox", "Bodycare"],
      description: "Exfoliating treatment with herbal wraps for glowing skin",
      icon: <FaSmile size={28} color="#d97706" />,
    },
  ];

  const toggleServices = () => {
    setShowAll(!showAll);
    if (!showAll) {
      scroll.scrollMore(600, { smooth: true });
    }
  };

  return (
    <section className="services-section" id="services">
      <div className="services-container">
        <div className="services-header">
          <h1 className="services-title">Our Beauty Services</h1>
          <p className="services-subtitle">
            Indulge in our exclusive beauty treatments crafted for royalty
          </p>
        </div>

        <div className="services-grid">
          {(showAll ? services : services.slice(0, 4)).map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-image-wrapper">
                <div className="service-icon-badge">{service.icon}</div>
                <img
                  src={service.image}
                  alt={service.title}
                  className="service-image"
                />
                <div className="service-price-badge">
                  <span className="service-price">{service.price}</span>
                </div>
              </div>

              <div className="service-content">
                <div className="service-tags">
                  {service.tags.map((tag, index) => (
                    <span key={index} className="service-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <h5 className="service-title-text">{service.title}</h5>
                <p className="service-description">{service.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="services-button-wrapper">
          <button className="services-toggle-btn" onClick={toggleServices}>
            {showAll ? "Show Less" : "Explore More"}
            <GiFlowerTwirl className="btn-icon" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
