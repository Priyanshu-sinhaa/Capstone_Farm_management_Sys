import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaSeedling, FaBell, FaRupeeSign, FaChartLine, FaEdit, FaSave, FaTimes } from "react-icons/fa";
import "./myprofile.scss";

const MyProfile = () => {
  const [profile, setProfile] = useState({
    username: "",
    email: "",
    mobile_number: "",
    address: "",
    category: "",
    profile_photo: "",
  });
  const [photoPreview, setPhotoPreview] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [message, setMessage] = useState("");
  const token = localStorage.getItem("access");

  useEffect(() => {
    const fetchProfile = async () => {
      if (!token) {
        setMessage("You are not logged in. Redirecting...");
        setTimeout(() => (window.location.href = "/user"), 2000);
        return;
      }
      try {
        const res = await axios.get("http://127.0.0.1:8000/api/auth/profile/view/", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProfile(res.data);
        setPhotoPreview(res.data.profile_photo || "/default-user.png");
        localStorage.setItem("username", res.data.username);
        localStorage.setItem("profile_photo", res.data.profile_photo || "");
      } catch (err) {
        console.error(err);
        setMessage("Failed to load profile. Please login again.");
        localStorage.clear();
        window.location.href = "/user";
      }
    };
    fetchProfile();
  }, [token]);

  const handleChange = (e) => setProfile({ ...profile, [e.target.name]: e.target.value });

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfile({ ...profile, profile_photo: file });
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("mobile_number", profile.mobile_number);
    formData.append("address", profile.address);
    formData.append("category", profile.category);
    if (profile.profile_photo instanceof File) formData.append("profile_photo", profile.profile_photo);

    try {
      const res = await axios.put(
        "http://127.0.0.1:8000/api/auth/profile/update/",
        formData,
        { headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" } }
      );
      setProfile(res.data);
      setPhotoPreview(res.data.profile_photo || "/default-user.png");
      localStorage.setItem("username", res.data.username);
      localStorage.setItem("profile_photo", res.data.profile_photo || "");
      window.dispatchEvent(new Event("profileUpdated"));
      setMessage("Profile updated successfully!");
      setEditMode(false);
    } catch (err) {
      console.error(err);
      setMessage("Failed to update profile.");
    }
  };

  return (
    <div className="myprofile-page">
      <div className="profile-wrapper">
        {/* LEFT CARD */}
        <div className="left-card">
          <div className="edit-top">
            {editMode && (
              <button className="save-btn" onClick={handleSave}>
                <FaSave /> Save
              </button>
            )}
            <button className="edit-btn" onClick={() => setEditMode(!editMode)}>
              {editMode ? <><FaTimes /> Cancel</> : <FaEdit />}
            </button>
          </div>

          <div className="profile-photo">
            <img src={photoPreview} alt="Profile" />
            {editMode && (
              <label className="edit-photo">
                <FaEdit />
                <input type="file" accept="image/*" onChange={handleFileChange} hidden />
              </label>
            )}
          </div>

          <h2>{profile.username}</h2>

          <div className="details">
            <p><strong>Email:</strong> {profile.email}</p>
            <p>
              <strong>Mobile:</strong>{" "}
              {editMode ? (
                <input
                  type="text"
                  name="mobile_number"
                  value={profile.mobile_number}
                  onChange={handleChange}
                />
              ) : (
                profile.mobile_number || "-"
              )}
            </p>
            <p>
              <strong>Address:</strong>{" "}
              {editMode ? (
                <input type="text" name="address" value={profile.address} onChange={handleChange} />
              ) : (
                profile.address || "-"
              )}
            </p>
            <p>
              <strong>Category:</strong>{" "}
              {editMode ? (
                <select name="category" value={profile.category} onChange={handleChange}>
                  <option value="">Select</option>
                  <option value="Farmer">Farmer</option>
                  <option value="Supplier">Supplier</option>
                  <option value="Other">Other</option>
                </select>
              ) : (
                profile.category || "-"
              )}
            </p>
          </div>

          {message && <p className="message">{message}</p>}
        </div>

        {/* RIGHT CARD */}
        <div className="right-card">
          <h3>Quick Tools</h3>
          <div className="tools-grid">
            <div className="tool-card">
              <FaSeedling className="icon" />
              <h4>AI Crop Recommendation</h4>
              <button onClick={() => (window.location.href = "/crop-recommendation")}>Use Tool</button>
            </div>
            <div className="tool-card">
              <FaBell className="icon" />
              <h4>Pest & Disease Alerts</h4>
              <button onClick={() => (window.location.href = "/pest-alerts")}>Use Tool</button>
            </div>
            <div className="tool-card">
              <FaRupeeSign className="icon" />
              <h4>Market Price Updates</h4>
              <button onClick={() => (window.location.href = "/market-prices")}>Use Tool</button>
            </div>
            <div className="tool-card">
              <FaChartLine className="icon" />
              <h4>Advisory Dashboard</h4>
              <button onClick={() => (window.location.href = "/advisory-dashboard")}>View Dashboard</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
