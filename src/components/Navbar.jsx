import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  FiMenu,
  FiX,
  FiHome,
  FiUser,
  FiCalendar,
} from "react-icons/fi";
import { GiScissors } from "react-icons/gi";
import "../Styles_/Navbar.css";

function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const closeMenu = () => setOpen(false);

  // 🔥 FIX: smooth scroll handler (without changing UI)
  const scrollToSection = (id) => {
    closeMenu();

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({
          behavior: "smooth",
        });
      }, 100);
    } else {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  const goBooking = () => {
    scrollToSection("contact");
  };

  return (
    <nav className="navbar">
      <div className="nav-container">

        {/* Logo (UNCHANGED STYLE) */}
        <Link to="/" className="logo" onClick={closeMenu}>
          BeautySalon
        </Link>

        {/* Menu */}
        <div className={`nav-menu ${open ? "active" : ""}`}>

          {/* HOME → scroll banner */}
          <Link
            to="/"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("home");
            }}
          >
            <FiHome /> Home
          </Link>

          {/* ABOUT */}
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("about");
            }}
          >
            <FiUser /> About
          </a>

          {/* SERVICES */}
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("services");
            }}
          >
            <GiScissors /> Services
          </a>

          {/* BOOK NOW (mobile) */}
          <button
            className="book-btn mobile-btn"
            onClick={goBooking}
          >
            <FiCalendar /> Book Now
          </button>
        </div>

        {/* Desktop Book Now (UNCHANGED STYLE) */}
        <button
          className="book-btn desktop-btn"
          onClick={goBooking}
        >
          <FiCalendar /> Book Now
        </button>

        {/* Burger */}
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