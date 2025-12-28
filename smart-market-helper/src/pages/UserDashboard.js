import React, { useEffect, useState } from "react";
import socket from "../socket";
import { useNavigate } from "react-router-dom";

export default function UserDashboard() {
  const stored = JSON.parse(localStorage.getItem("sm_user") || "{}");
  const [selectedMarket, setSelectedMarket] = useState(null);
  const [requests, setRequests] = useState([]);
  const [desc, setDesc] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [secondDesc, setSecondDesc] = useState("");
  const [secondImage, setSecondImage] = useState(null);
  const API = process.env.REACT_APP_API_URL || "http://localhost:5000";
  const navigate = useNavigate();

  const fetchMyRequests = async () => {
    if (!stored.email) return;
    try {
      const res = await fetch(`${API}/api/requests?userEmail=${encodeURIComponent(stored.email)}`);
      const json = await res.json();
      setRequests(json);
      console.log("Fetched my requests:", json);
    } catch (err) {
      console.error("Error fetching requests:", err);
    }
  };

  const fileToBase64 = (file) =>
    new Promise((res, rej) => {
      const reader = new FileReader();
      reader.onload = () => res(reader.result);
      reader.onerror = rej;
      reader.readAsDataURL(file);
    });

  const submitNewRequest = async (e) => {
    e.preventDefault();
    if (!desc || !selectedMarket) return alert("Choose market and enter description");
    let imageBase64 = imageFile ? await fileToBase64(imageFile) : null;
    const payload = {
      description: desc,
      market: selectedMarket,
      userEmail: stored.email,
      type: "new",
      imageBase64,
    };
    await fetch(`${API}/api/requests`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setDesc("");
    setImageFile(null);
    fetchMyRequests();
  };

  const submitSecondRequest = async (e) => {
    e.preventDefault();
    if (!secondDesc || !selectedMarket) return alert("Choose market and enter description");
    let imageBase64 = secondImage ? await fileToBase64(secondImage) : null;
    const payload = {
      description: secondDesc,
      market: selectedMarket,
      userEmail: stored.email,
      type: "secondhand",
      imageBase64,
    };
    await fetch(`${API}/api/requests`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setSecondDesc("");
    setSecondImage(null);
    fetchMyRequests();
  };

  useEffect(() => {
    if (!stored.email) return;

    socket.emit("join", { email: stored.email, role: stored.role });

    // handle live updates
    const handleUpdated = (data) => {
      setRequests((prev) => {
        const exists = prev.find((r) => r._id === data._id);
        if (exists) {
          return prev.map((r) => (r._id === data._id ? data : r));
        } else {
          // add new request if it was created by this user
          return data.userEmail === stored.email ? [data, ...prev] : prev;
        }
      });
    };

    socket.on("requestUpdated", handleUpdated);

    fetchMyRequests();

    return () => {
      socket.off("requestUpdated", handleUpdated);
    };
  }, [stored.email, stored.role]);

  const statusSteps = ["accepted", "searching", "found", "notified", "completed"];

  return (
    <div className="container">
      <button className="btn-back" onClick={() => navigate(-1)}>← Back</button>
      <header className="hero">
        <div style={{ padding: "40px 20px" }}>
          <h1 style={{ margin: 0 }}>Welcome, {stored.email}</h1>
          <p className="small">Select a local market and request products</p>
        </div>
      </header>

      <main className="container">
        {/* Market selection */}
        <section>
          <h2 className="section-title">Choose Your Local Market</h2>
          <div className="grid">
            {["Central Market", "Bazaar Street", "Community Shops"].map((mkt, idx) => (
              <div
                key={mkt}
                className={`market-card ${selectedMarket === mkt ? "selected" : ""}`}
                onClick={() => setSelectedMarket(mkt)}
              >
                <img
                  src={`/images/market${idx + 1}.jpg`}
                  alt={mkt}
                  style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "10px" }}
                />
                <h3>{mkt}</h3>
              </div>
            ))}
          </div>
          {selectedMarket && <p style={{ fontWeight: 700 }}>Selected: {selectedMarket}</p>}
        </section>

        {/* New Request */}
        <section>
          <h2 className="section-title">Request a New Product</h2>
          <form className="card" onSubmit={submitNewRequest}>
            <label>Upload Product Image (optional)</label>
            <div className="file-input-wrapper">
              <span className="file-input-button">Choose File</span>
              <input type="file" onChange={(e) => setImageFile(e.target.files[0])} />
            </div>
            <label>Product Description</label>
            <textarea
              placeholder="What do you want?"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            />
            <button className="btn-primary" type="submit">Submit Request</button>
          </form>
        </section>

        {/* Second-Hand Request */}
        <section>
          <h2 className="section-title">Request a Second-Hand Product</h2>
          <form className="card" onSubmit={submitSecondRequest}>
            <label>Reference Image (optional)</label>
            <div className="file-input-wrapper">
              <span className="file-input-button">Choose File</span>
              <input type="file" onChange={(e) => setSecondImage(e.target.files[0])} />
            </div>
            <label>Describe the second-hand item you want</label>
            <textarea
              placeholder="e.g. Used bicycle..."
              value={secondDesc}
              onChange={(e) => setSecondDesc(e.target.value)}
            />
            <button className="btn-primary" type="submit">Submit Second-Hand Request</button>
          </form>
        </section>

        {/* Requests */}
        <section>
          <h2 className="section-title">Your Requests</h2>
          <div className="grid">
            {requests.length === 0 ? (
              <p>No requests yet.</p>
            ) : (
              requests.map((r) => (
                <div className="card" key={r._id}>
                  {r.imageBase64 && (
                    <img
                      src={r.imageBase64}
                      alt="ref"
                      style={{ width: "100%", height: 160, objectFit: "cover", borderRadius: 8 }}
                    />
                  )}
                  <h3>{r.description}</h3>
                  <p className="small"><strong>Market:</strong> {r.market}</p>
                  <p className="small"><strong>Type:</strong> {r.type}</p>

                  <div className="tracking">
                    {["Accepted", "Searching", "Product Found", "User Notified", "Order Finished"].map((label, i) => (
                      <div
                        key={i}
                        className={`step ${statusSteps.indexOf(r.status) >= i ? "active" : ""}`}
                      >
                        {label}
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
