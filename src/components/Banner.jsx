import BannerImage from "../assets/SalonBanner.jpg";
import { Link } from "react-scroll";
import { FaCalendarAlt } from "react-icons/fa";
import "../Styles_/Banner.css";

const Banner = () => {
  return (
    <section id="home" className="banner-section">
      <div
        className="banner-container"
        style={{ backgroundImage: `url(${BannerImage})` }}
      >
        <div className="banner-overlay" />

        <div className="banner-content">
          <h1 className="banner-title">
            The Royal Spa <br />& Salon
          </h1>

          <p className="banner-subtitle">
            Experience Beauty <br />Redefined
          </p>

          {/* Scroll to CONTACT */}
          <Link
            to="contact"
            smooth={true}
            duration={500}
            className="banner-btn"
          >
            <FaCalendarAlt className="banner-btn-icon" />
            BOOK YOUR EXPERIENCE
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Banner;