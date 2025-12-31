import React from "react";
import "./service.scss";
import {
  FaRecycle,
  FaLeaf,
  FaTruck,
  FaIndustry,
  FaChartLine,
  FaPeopleCarry,
} from "react-icons/fa";

const servicesData = [
  {
    icon: <FaRecycle />,
    title: "Recycling Solutions",
    text: "Efficient collection, sorting, and recycling for all types of waste materials.",
  },
  {
    icon: <FaLeaf />,
    title: "Sustainable Farming",
    text: "Empowering farmers with eco-friendly tools and sustainable farming practices.",
  },
  {
    icon: <FaTruck />,
    title: "Smart Logistics",
    text: "Tech-enabled waste pickup and delivery services to ensure smooth operations.",
  },
  {
    icon: <FaIndustry />,
    title: "Industrial Partnerships",
    text: "Collaborating with businesses to minimize waste and promote circular economy.",
  },
  {
    icon: <FaChartLine />,
    title: "Data & Insights",
    text: "Real-time analytics and tracking to monitor sustainability progress and impact.",
  },
  {
    icon: <FaPeopleCarry />,
    title: "Community Engagement",
    text: "Bringing people together through awareness, workshops, and local programs.",
  },
];

const Services = () => {
  return (
    <div className="services">
      {/* HERO SECTION */}
      <div className="services-hero">
        <h1>
          Our <span>Services</span>
        </h1>
        <p>
          Driving sustainability through technology, community, and innovation.
          Explore how we make eco-friendly living accessible to everyone.
        </p>
      </div>

      {/* SERVICES GRID */}
      <div className="services-grid">
        {servicesData.map((service, index) => (
          <div key={index} className="service-card">
            <div className="icon">{service.icon}</div>
            <h4>{service.title}</h4>
            <p>{service.text}</p>
          </div>
        ))}
      </div>

      {/* HOW IT WORKS - IMPROVED FLOW */}
      <div className="how-it-works">
        <h2>How It Works</h2>
        <div className="flow-container">
          <div className="step">
            <div className="circle">1</div>
            <h4>Connect</h4>
            <p>Join our platform and become part of the sustainable ecosystem.</p>
          </div>

          <div className="arrow">➜</div>

          <div className="step">
            <div className="circle">2</div>
            <h4>Collect</h4>
            <p>We pick up or process your recyclables with efficiency and care.</p>
          </div>

          <div className="arrow">➜</div>

          <div className="step">
            <div className="circle">3</div>
            <h4>Contribute</h4>
            <p>Track your environmental impact and be part of the change.</p>
          </div>
        </div>
      </div>

      {/* CALL TO ACTION - LIGHT GRADIENT */}
      <div className="cta-section">
        <h2>Ready to Make a Difference?</h2>
        <p>Join our mission towards a cleaner and smarter planet today.</p>
        <a href="/contact" className="cta-btn">Get in Touch</a>
      </div>
    </div>
  );
};

export default Services;
