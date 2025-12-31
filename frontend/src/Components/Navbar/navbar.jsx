import React, { useState, useEffect, useRef } from "react";
import { FaUserCircle, FaBars, FaTimes } from "react-icons/fa";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./navbar.scss";

const Navbar = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [username, setUsername] = useState(localStorage.getItem("username") || null);
  const [profilePhoto, setProfilePhoto] = useState(localStorage.getItem("profile_photo") || null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const updateUserData = () => {
      setUsername(localStorage.getItem("username"));
      setProfilePhoto(localStorage.getItem("profile_photo"));
    };
    updateUserData();
    window.addEventListener("storage", updateUserData);
    window.addEventListener("profileUpdated", updateUserData);
    return () => {
      window.removeEventListener("storage", updateUserData);
      window.removeEventListener("profileUpdated", updateUserData);
    };
  }, []);

  useEffect(() => {
    setDropdownOpen(false);
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleToggle = () => setIsMobile(!isMobile);

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("username");
    localStorage.removeItem("profile_photo");
    setUsername(null);
    setProfilePhoto(null);
    navigate("/user");
  };

  const handleProfileClick = () => setDropdownOpen((prev) => !prev);

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">MyFarm</Link>
      </div>

      <ul className={isMobile ? "nav-links-mobile" : "nav-links"}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/contact">Contact</Link></li>

        <li className="user-section">
          {username ? (
            <div className="user-dropdown" ref={dropdownRef}>
              {profilePhoto ? (
                <img
                  src={profilePhoto}
                  alt="User"
                  className="user-icon-photo"
                  onClick={handleProfileClick}
                />
              ) : (
                <FaUserCircle className="user-icon" onClick={handleProfileClick} />
              )}

              <div
                className={`dropdown-menu ${dropdownOpen ? "open" : ""}`}
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                {dropdownOpen && (
                  <>
                    <p className="welcome-text">Hi, {username}</p>
                    <Link to="/myprofile">My Profile</Link>
                    <Link to="/myfarm">My Farm</Link>
                    <button onClick={handleLogout}>Logout</button>
                  </>
                )}
              </div>
            </div>
          ) : (
            <Link to="/user">
              <FaUserCircle className="user-icon" />
            </Link>
          )}
        </li>
      </ul>

      <div className="mobile-menu-icon" onClick={handleToggle}>
        {isMobile ? <FaTimes /> : <FaBars />}
      </div>
    </nav>
  );
};

export default Navbar;
