import React from "react";
import "./contact.scss";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaSeedling, FaHandsHelping, FaRecycle } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="contact">
      {/* LEFT SECTION */}
      <div className="contact-left">
        <h1>
          Let’s <span>Grow Together</span>
        </h1>
        <p>
          At MyFarm, we believe every small action towards sustainability makes a big difference.
          Join us in building a future where technology and nature thrive together.
        </p>

        <div className="values">
          <div className="value-card">
            <FaSeedling className="icon" />
            <div>
              <h4>Our Mission</h4>
              <p>To empower individuals and communities to embrace eco-conscious living.</p>
            </div>
          </div>
          <div className="value-card">
            <FaHandsHelping className="icon" />
            <div>
              <h4>Our Vision</h4>
              <p>A sustainable planet where innovation nurtures growth for all.</p>
            </div>
          </div>
          <div className="value-card">
            <FaRecycle className="icon" />
            <div>
              <h4>Our Promise</h4>
              <p>To create meaningful impact through smart, circular solutions.</p>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="contact-right">
        <h2>Contact Us</h2>
        <p>We’d love to hear from you! Fill the form below or reach us directly.</p>

        <form className="contact-form">
          <div className="form-group">
            <input type="text" placeholder="Your Name" required />
          </div>
          <div className="form-group">
            <input type="email" placeholder="Your Email" required />
          </div>
          <div className="form-group">
            <textarea rows="4" placeholder="Your Message" required></textarea>
          </div>
          <button type="submit" className="submit-btn">Send Message</button>
        </form>

        <div className="contact-info">
          <div className="info-item">
            <FaPhoneAlt className="icon" />
            <span>7058058027</span>
          </div>
          <div className="info-item">
            <FaEnvelope className="icon" />
            <span>pratiksingh0580@gmail.com</span>
          </div>
          <div className="info-item">
            <FaMapMarkerAlt className="icon" />
            <span>Lovely Professional University, Phagwara, Punjab</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
