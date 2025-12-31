import React, { useState, useEffect } from "react";
import axios from "axios";
import "./myfarm.scss";

const MyFarm = () => {
  const [farms, setFarms] = useState([]);
  const [selectedFarm, setSelectedFarm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [newFarmName, setNewFarmName] = useState("");
  const [newFarmLocation, setNewFarmLocation] = useState("");
  const [newCropName, setNewCropName] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const token = localStorage.getItem("token");

  // ------------------ FETCH FARMS ------------------
  useEffect(() => {
    const fetchFarms = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8000/api/farm/list/", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFarms(res.data);
      } catch (err) {
        console.error("Error fetching farms:", err);
        setError("Failed to load your farms");
      } finally {
        setLoading(false);
      }
    };
    fetchFarms();
  }, [token]);

  // ------------------ CREATE FARM ------------------
  const handleCreateFarm = async () => {
    if (!newFarmName.trim() || !newFarmLocation.trim()) return;
    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/farm/create/",
        { name: newFarmName, location: newFarmLocation },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setFarms([...farms, res.data]);
      setNewFarmName("");
      setNewFarmLocation("");
    } catch (err) {
      console.error("Error creating farm:", err);
      alert("Failed to create farm");
    }
  };

  // ------------------ DELETE FARM ------------------
  const handleDeleteFarm = async (farmId) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/farm/delete/${farmId}/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setFarms(farms.filter((f) => f.id !== farmId));
      if (selectedFarm?.id === farmId) setSelectedFarm(null);
    } catch (err) {
      console.error("Error deleting farm:", err);
      alert("Failed to delete farm");
    }
  };

  // ------------------ SELECT FARM ------------------
  const handleSelectFarm = async (farm) => {
    setSelectedFarm(farm);
    try {
      const res = await axios.get(`http://127.0.0.1:8000/api/farm/${farm.id}/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSelectedFarm(res.data);
    } catch (err) {
      console.error("Error fetching farm details:", err);
      alert("Failed to load farm details");
    }
  };

  // ------------------ ADD CROP ------------------
  const handleAddCrop = async () => {
    if (!newCropName.trim() || !selectedFarm) return;
    try {
      const res = await axios.post(
        `http://127.0.0.1:8000/api/farm/${selectedFarm.id}/add_crop/`,
        { name: newCropName },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSelectedFarm({
        ...selectedFarm,
        crops: [...(selectedFarm.crops || []), res.data],
      });
      setNewCropName("");
    } catch (err) {
      console.error("Error adding crop:", err);
      alert("Failed to add crop");
    }
  };

  // ------------------ DELETE CROP ------------------
  const handleDeleteCrop = async (cropId) => {
    try {
      await axios.delete(
        `http://127.0.0.1:8000/api/farm/${selectedFarm.id}/delete_crop/${cropId}/`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSelectedFarm({
        ...selectedFarm,
        crops: selectedFarm.crops.filter((c) => c.id !== cropId),
      });
    } catch (err) {
      console.error("Error deleting crop:", err);
      alert("Failed to delete crop");
    }
  };

  // ------------------ RENDER ------------------
  if (loading) return <div className="loading">Loading farm data...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="myfarm-page">
      {/* ---------- Sidebar ---------- */}
      <aside className={`farm-sidebar ${sidebarOpen ? "" : "closed"}`}>
        <div className="sidebar-top">
          <h3>My Farms</h3>
          <button
            className="toggle-btn"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? "Hide" : "Show"}
          </button>
        </div>

        <div className="farm-list">
          {farms.map((farm) => (
            <div
              key={farm.id}
              className={`farm-item ${
                selectedFarm?.id === farm.id ? "active" : ""
              }`}
              onClick={() => handleSelectFarm(farm)}
            >
              <div>
                <div className="farm-name">{farm.name}</div>
                <div className="farm-sub">{farm.location}</div>
              </div>
              <div className="farm-actions">
                <button
                  className="small danger"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteFarm(farm.id);
                  }}
                >
                  ✕
                </button>
              </div>
            </div>
          ))}

          <div className="create-farm">
            <input
              placeholder="Farm Name"
              value={newFarmName}
              onChange={(e) => setNewFarmName(e.target.value)}
            />
            <input
              placeholder="Location"
              value={newFarmLocation}
              onChange={(e) => setNewFarmLocation(e.target.value)}
            />
            <div className="create-actions">
              <button className="black-btn full" onClick={handleCreateFarm}>
                + Create Farm
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* ---------- Main Section ---------- */}
      <main className="farm-main">
        {!selectedFarm ? (
          <div className="empty-state">
            Select a farm to view its details.
          </div>
        ) : (
          <>
            <div className="farm-header">
              <h2>{selectedFarm.name}</h2>
            </div>

            <div className="farm-body">
              {/* ----- Left Card: Farm Details ----- */}
              <div className="sidebar-farm-card">
                <div className="farm-meta">
                  <label>Location:</label>
                  <div className="value">{selectedFarm.location}</div>
                  <label>Created:</label>
                  <div className="value">
                    {new Date(selectedFarm.created_at).toLocaleDateString()}
                  </div>
                </div>

                <div className="section-title">Crops</div>
                <ul className="crop-list">
                  {(selectedFarm.crops || []).map((crop) => (
                    <li key={crop.id}>
                      <div className="crop-info">
                        <span>{crop.name}</span>
                      </div>
                      <div className="crop-actions">
                        <button
                          className="icon-btn"
                          onClick={() => handleDeleteCrop(crop.id)}
                        >
                          🗑
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="add-crop">
                  <input
                    placeholder="Crop name"
                    value={newCropName}
                    onChange={(e) => setNewCropName(e.target.value)}
                  />
                  <button className="black-btn full" onClick={handleAddCrop}>
                    + Add Crop
                  </button>
                </div>
              </div>

              {/* ----- Right Section: Analytics Placeholder ----- */}
              <div className="analytics-section">
                <div className="analytics-cards">
                  <div className="card">
                    <h4>Crop Health</h4>
                    <p>Coming soon...</p>
                  </div>
                  <div className="card">
                    <h4>Weather</h4>
                    <p>Coming soon...</p>
                  </div>
                  <div className="card">
                    <h4>Yield Prediction</h4>
                    <p>Coming soon...</p>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default MyFarm;
