import React, { useState, useMemo, useCallback } from "react";
import {
  FiCalendar,
  FiCheck,
  FiClock,
  FiInfo,
  FiPhone,
  FiUser,
  FiX,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import "../Styles_/Contact.css";

const Contact = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [errors, setErrors] = useState({});
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [time, setTime] = useState("");
  const [selectedServices, setSelectedServices] = useState([]);

  const services = useMemo(
    () => [
      "Hair Styling",
      "Facial Treatment",
      "Manicure/Pedicure",
      "Massage Therapy",
      "Makeup Artistry",
      "Hair Coloring",
      "Waxing",
      "Skin Care",
      "Body Treatment",
      "Others",
    ],
    []
  );

  const toggleServices = useCallback((service) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  }, []);

  const Validateform = useCallback(() => {
    const error = {};

    if (!name.trim()) error.name = "Name field is empty";

    if (!phone.trim()) {
      error.phone = "Number field is empty";
    } else if (!/^\d{10}$/.test(phone)) {
      error.phone = "Required 10 digit number";
    }

    if (!date) error.date = "Date is required";
    if (!time) error.time = "Time is required";

    if (selectedServices.length === 0) {
      error.services = "Please select at least one service.";
    }

    return error;
  }, [name, phone, date, time, selectedServices]);

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();

      const validationError = Validateform();

      if (Object.keys(validationError).length > 0) {
        setErrors(validationError);
        return;
      }

      setErrors({});
      setIsSubmitting(true);

      setTimeout(() => {
        navigate("/appointment", {
          state: {
            name,
            phone,
            services: selectedServices,
            date,
            time,
          },
        });

        setName("");
        setPhone("");
        setDate("");
        setTime("");
        setSelectedServices([]);
        setIsSubmitting(false);
      }, 1000);
    },
    [
      Validateform,
      navigate,
      name,
      phone,
      selectedServices,
      date,
      time,
    ]
  );

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div className="contact-header">
          <h1 className="contact-title">Book Your Beauty Session</h1>
          <p className="contact-subtitle">
            Let us create your perfect beauty experience
          </p>
        </div>

        <form onSubmit={handleSubmit} className="contact-form">
          {/* Name + Phone */}
          <div className="form-row">
            <div className="form-group">
              <div className="input-wrapper">
                <FiUser className="input-icon" />
                <input
                  type="text"
                  placeholder="Your Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`form-input ${
                    errors.name ? "input-error" : ""
                  }`}
                />
              </div>

              {errors.name && (
                <div className="error-message">
                  <FiInfo className="error-icon" />
                  {errors.name}
                </div>
              )}
            </div>

            <div className="form-group">
              <div className="input-wrapper">
                <FiPhone className="input-icon" />
                <input
                  type="tel"
                  placeholder="Enter your mobile number"
                  value={phone}
                  onChange={(e) =>
                    setPhone(
                      e.target.value.replace(/\D/g, "").slice(0, 10)
                    )
                  }
                  className={`form-input ${
                    errors.phone ? "input-error" : ""
                  }`}
                />
              </div>

              {errors.phone && (
                <div className="error-message">{errors.phone}</div>
              )}
            </div>
          </div>

          {/* Services */}
          <div className="services-section">
            <label className="services-label">Select Services</label>

            {selectedServices.length > 0 && (
              <div className="selected-tags">
                {selectedServices.map((service) => (
                  <span
                    key={service}
                    className="service-tag"
                    onClick={() => toggleServices(service)}
                  >
                    {service}
                    <FiX className="tag-close" />
                  </span>
                ))}
              </div>
            )}

            <div className="services-grid">
              {services.map((service) => (
                <div
                  key={service}
                  onClick={() => toggleServices(service)}
                  className={`service-card ${
                    selectedServices.includes(service)
                      ? "service-selected"
                      : ""
                  }`}
                >
                  <FiCheck className="service-check" />
                  <small className="service-name">{service}</small>
                </div>
              ))}
            </div>

            {errors.services && (
              <div className="error-message">{errors.services}</div>
            )}
          </div>

          {/* Date + Time */}
          <div className="form-row">
            <div className="form-group">
              <div className="input-wrapper">
                <FiCalendar className="input-icon" />
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className={`form-input ${
                    errors.date ? "input-error" : ""
                  }`}
                />
              </div>

              {errors.date && (
                <div className="error-message">{errors.date}</div>
              )}
            </div>

            <div className="form-group">
              <div className="input-wrapper">
                <FiClock className="input-icon" />
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className={`form-input ${
                    errors.time ? "input-error" : ""
                  }`}
                />
              </div>

              {errors.time && (
                <div className="error-message">{errors.time}</div>
              )}
            </div>
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="submit-btn"
          >
            {isSubmitting
              ? "Scheduling your appointment..."
              : "Confirm Booking"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;