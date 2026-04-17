import React from "react";
import { useLocation } from "react-router-dom";
import { FiCalendar, FiClock, FiUser, FiPhone } from "react-icons/fi";
import "../Styles_/Appointment.css";

const Appointment = () => {
  const { state } = useLocation();

  const {
    name = "",
    phone = "",
    services = [],
    date = "",
    time = "",
  } = state || {};

  const message = `Name: ${name}
Phone: ${phone}
Services: ${services.join(", ")}
Date: ${date}
Time: ${time}`;

  const openWhatsApp = () => {
    window.open(
      `https://wa.me/917010404040?text=${encodeURIComponent(message)}`,
      "_blank",
    );
  };

  return (
    <section className="appoint-page">
      <div className="appoint-box">
        <h1>Appointment Summary</h1>

        <div className="appoint-card">
          <p>
            <FiUser /> {name}
          </p>
          <p>
            <FiPhone /> {phone}
          </p>
          <p>💄 {services.join(", ")}</p>
          <p>
            <FiCalendar /> {date}
          </p>
          <p>
            <FiClock /> {time}
          </p>
        </div>

        <button onClick={openWhatsApp} className="wa-btn">
          Confirm in WhatsApp
        </button>
      </div>
    </section>
  );
};

export default Appointment;
