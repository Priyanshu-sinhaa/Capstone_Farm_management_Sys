import React, { useState, useEffect } from "react";
import "./about.scss";
import {
  FaLeaf,
  FaRecycle,
  FaTruck,
  FaHandsHelping,
  FaGlobe,
  FaSeedling,
} from "react-icons/fa";

const features = [
  { icon: <FaLeaf />, title: "Eco Friendly", text: "Sustainable solutions for a better tomorrow." },
  { icon: <FaRecycle />, title: "Recycling", text: "Efficient waste management with advanced systems." },
  { icon: <FaTruck />, title: "Fast Logistics", text: "Swift and safe pickup & delivery of recyclables." },
  { icon: <FaHandsHelping />, title: "Community", text: "Empowering people to join the circular economy." },
  { icon: <FaGlobe />, title: "Global Impact", text: "Contributing towards a cleaner, greener planet." },
  { icon: <FaSeedling />, title: "Innovation", text: "Leveraging AI & IoT for smarter sustainability." },
];

const About = () => {
  const [positions, setPositions] = useState([0, 1, 2, 3, 4, 5]);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setPositions((prev) => {
          const newPositions = [...prev];
          const first = newPositions.shift();
          newPositions.push(first);
          return newPositions;
        });
        setAnimating(false);
      }, 800);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="about">
      {/* HERO */}
      <div className="hero-about">
        <div className="hero-left">
          <h1>
            About <span>Our Mission</span>
          </h1>
          <p>
            We are revolutionizing sustainability through technology — connecting
            individuals, businesses, and organizations to drive impactful change
            for a cleaner planet.
          </p>
        </div>

        <div className="hero-right">
          <div className="diag-wrapper">
            {positions.slice(0, 5).map((featureIndex, i) => {
              const feature = features[featureIndex];
              const offset = i * 40; 
              return (
                <div
                  key={featureIndex}
                  className={`diag-card ${animating ? "animating" : ""}`}
                  style={{
                    top: `${offset}px`,
                    left: `${offset}px`,
                    zIndex: i,
                  }}
                >
                  <div className="icon">{feature.icon}</div>
                </div>
              );
            })}

            <div className={`center-card ${animating ? "animating" : ""}`}>
              <div className="icon">{features[positions[5]].icon}</div>
              <h4>{features[positions[5]].title}</h4>
              <p>{features[positions[5]].text}</p>
            </div>
          </div>
        </div>
      </div>

      {/* MISSION & VISION */}
      <div className="mission-vision">
        <h2>Our Mission & Vision</h2>
        <div className="cards-container">
          <div className="card">
            <h3>Mission</h3>
            <p>
              Build a circular ecosystem that reduces waste, promotes recycling, and empowers individuals to adopt sustainable practices.
            </p>
          </div>
          <div className="card">
            <h3>Vision</h3>
            <p>
              A cleaner, smarter, and sustainable planet where technology bridges people and purpose.
            </p>
          </div>
        </div>
      </div>

      {/* WHY CHOOSE US */}
      <div className="why-us">
        <h2>Why Choose Us?</h2>
        <div className="cards-container">
          <div className="card">
            <h4>Technology Driven</h4>
            <p>We harness AI & IoT to automate and improve waste management processes.</p>
          </div>
          <div className="card">
            <h4>Trusted Network</h4>
            <p>Our partners and users form a growing, reliable community of changemakers.</p>
          </div>
          <div className="card">
            <h4>Transparent & Efficient</h4>
            <p>Real-time tracking and data-backed insights ensure accountability and efficiency.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
