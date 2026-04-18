import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FiMenu, FiX, FiHome, FiUser, FiCalendar } from "react-icons/fi";
import { GiScissors } from "react-icons/gi";
import "../Styles_/Navbar.css";

function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const closeMenu = () => setOpen(false);

  const scrollToSection = (id) => {
    closeMenu();

    if (location.pathname !== "/") {
      navigate("/");

      setTimeout(() => {
        const section = document.getElementById(id);

        section?.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }, 200);
    } else {
      const section = document.getElementById(id);

      section?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  };

  const goBooking = () => {
    scrollToSection("contact");
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link
          to="/"
          className="logo"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("home");
          }}
        >
          BeautySalon
        </Link>

        <div className={`nav-menu ${open ? "active" : ""}`}>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("home");
            }}
          >
            <FiHome /> Home
          </a>

          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("about");
            }}
          >
            <FiUser /> About
          </a>

          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("services");
            }}
          >
            <GiScissors /> Services
          </a>

          <button
            className="book-btn mobile-btn"
            onClick={goBooking}
          >
            <FiCalendar /> Book Now
          </button>
        </div>

        <button
          className="book-btn desktop-btn"
          onClick={goBooking}
        >
          <FiCalendar /> Book Now
        </button>

        <div
          className="menu-icon"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;