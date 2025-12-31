import React, { useEffect, useState } from "react";
import "./home.scss";
import {
  FaSeedling,
  FaCloudSunRain,
  FaFlask,
  FaBell,
  FaRupeeSign,
  FaChartLine,
  FaLock,
} from "react-icons/fa";

const Home = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Simulated login
  const [barData, setBarData] = useState([
    { label: "Wheat", value: 60, color: "#66bb6a" },
    { label: "Rice", value: 7, color: "#ffa726" },
    { label: "Maize", value: 4, color: "#42a5f5" },
    { label: "Soy", value: 3, color: "#ab47bc" },
    { label: "Cotton", value: 12, color: "#ef5350" },
  ]);

  // Animate bars on mount
  useEffect(() => {
    const targetValues = [60, 80, 45, 70, 90];
    const interval = setInterval(() => {
      setBarData((prev) =>
        prev.map((bar, i) => {
          if (bar.value < targetValues[i]) {
            return { ...bar, value: bar.value + 2 };
          }
          return bar;
        })
      );
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home">
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Smarter Farming with <span>MyFarm</span>
          </h1>
          <p>
            Empowering small and marginal farmers with AI-driven crop
            recommendations, soil insights, and real-time advisory — all in one
            intelligent platform.
          </p>
          <div className="hero-actions">
            <button className="primary-btn">Get Crop Advice</button>
            <button className="secondary-btn">Check Weather</button>
          </div>
        </div>

        {/* BUILT-IN DASHBOARD PREVIEW */}
        <div className="dashboard-preview">
          <div className="dashboard-header">
            <h3>Farmer Dashboard</h3>
            <span className="status">Demo View</span>
          </div>

          <div className="dashboard-cards">
            <div className="card">
              <FaSeedling className="icon" />
              <div>
                <p className="label">Recommended Crop</p>
                <h4>Wheat</h4>
              </div>
            </div>
            <div className="card">
              <FaCloudSunRain className="icon" />
              <div>
                <p className="label">Weather</p>
                <h4>24°C | Humid</h4>
              </div>
            </div>
            <div className="card">
              <FaFlask className="icon" />
              <div>
                <p className="label">Soil Health</p>
                <h4>8.7 / 10</h4>
              </div>
            </div>
          </div>

          <div className="chart-section">
            {isLoggedIn ? (
              <div className="animated-chart">
                {barData.map((bar, idx) => (
                  <div key={idx} className="bar-container">
                    <div
                      className="bar"
                      style={{
                        height: `${bar.value}%`,
                        background: bar.color,
                        transition: "height 0.5s ease",
                      }}
                    ></div>
                    <span className="bar-label">{bar.label}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="login-prompt">
                <FaLock className="lock-icon" />
                <h3>Login to view your analytics</h3>
                <p>
                  Access personalized insights and Power BI visualizations for
                  your crops, soil, and weather data.
                </p>
                <button className="primary-btn" onClick={() => setIsLoggedIn(true)}>
                  Login Now
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="features">
        <h2>Smart Tools for Smarter Farming</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <FaSeedling className="icon" />
            <h3>AI Crop Recommendation</h3>
            <p>
              Get scientifically optimized crop suggestions based on soil,
              weather, and region data.
            </p>
          </div>

          <div className="feature-card">
            <FaCloudSunRain className="icon" />
            <h3>Weather Intelligence</h3>
            <p>
              Access real-time forecasts and rainfall insights for accurate
              farm planning.
            </p>
          </div>

          <div className="feature-card">
            <FaFlask className="icon" />
            <h3>Soil Health Analysis</h3>
            <p>
              Know your soil nutrients and receive data-backed fertilizer
              recommendations.
            </p>
          </div>

          <div className="feature-card">
            <FaBell className="icon" />
            <h3>Pest & Disease Alerts</h3>
            <p>
              Detect issues early with AI-based monitoring and preventive
              suggestions.
            </p>
          </div>

          <div className="feature-card">
            <FaRupeeSign className="icon" />
            <h3>Market Price Updates</h3>
            <p>
              Stay informed with live mandi prices and government support
              schemes.
            </p>
          </div>

          <div className="feature-card">
            <FaChartLine className="icon" />
            <h3>Advisory Dashboard</h3>
            <p>
              Access your personalized farm insights and progress reports on one
              clean dashboard.
            </p>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta">
        <h2>Start Growing Smarter Today</h2>
        <p>
          Join thousands of farmers optimizing yield and sustainability with
          data-backed farming insights.
        </p>
        <a href="/user"><button className="cta-btn">Join MyFarm</button></a>
      </section>
    </div>
  );
};

export default Home;
