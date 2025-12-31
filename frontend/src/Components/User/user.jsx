import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./user.scss";
import { FaLeaf, FaUser, FaLock, FaEnvelope } from "react-icons/fa";

const User = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (isSignup && formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    const url = isSignup
      ? "http://127.0.0.1:8000/api/auth/signup/"
      : "http://127.0.0.1:8000/api/auth/login/";

    try {
      const payload = isSignup
        ? { username: formData.username, email: formData.email, password: formData.password }
        : { username: formData.username, password: formData.password };

      const res = await axios.post(url, payload);

      if (isSignup) {
        setMessage("Signup successful! Please login.");
        setIsSignup(false);
      } else {
        localStorage.setItem("access", res.data.access);
        localStorage.setItem("refresh", res.data.refresh);
        localStorage.setItem("username", res.data.user.username);

        // Trigger update for Navbar
        window.dispatchEvent(new Event("storage"));

        setMessage("Login successful!");
        navigate("/");
      }
    } catch (err) {
      const errorMsg = err.response?.data
        ? Object.values(err.response.data).flat().join(" ")
        : "Something went wrong";
      setMessage(errorMsg);
    }
  };

  return (
    <div className="user-page">
      <div className="user-left">
        <div className="branding">
          <FaLeaf className="icon" />
          <h1>Welcome to <span>MyFarm</span></h1>
          <p>Join us in growing a sustainable future — one small step at a time.</p>
        </div>
      </div>

      <div className="user-right">
        <div className="form-container">
          <h2>{isSignup ? "Create Account" : "Welcome Back"}</h2>
          <p>{isSignup ? "Sign up to start your sustainable journey with MyFarm." : "Login to continue making a difference."}</p>

          {message && <p className="message">{message}</p>}

          <form className="user-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <FaUser className="icon" />
              <input
                type="text"
                placeholder="Username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </div>

            {isSignup && (
              <div className="form-group">
                <FaEnvelope className="icon" />
                <input
                  type="email"
                  placeholder="Email Address"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            )}

            <div className="form-group">
              <FaLock className="icon" />
              <input
                type="password"
                placeholder="Password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            {isSignup && (
              <div className="form-group">
                <FaLock className="icon" />
                <input
                  type="password"
                  placeholder="Confirm Password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>
            )}

            <button type="submit" className="submit-btn">
              {isSignup ? "Sign Up" : "Login"}
            </button>
          </form>

          <div className="toggle-section">
            {isSignup ? (
              <>
                <p>Already have an account?</p>
                <button onClick={() => setIsSignup(false)} className="toggle-btn">Login</button>
              </>
            ) : (
              <>
                <p>Don't have an account?</p>
                <button onClick={() => setIsSignup(true)} className="toggle-btn">Sign Up</button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default User;
