import React, { useEffect, useState } from "react";
import socket from "../socket";
import { useNavigate } from "react-router-dom";

export default function AgentDashboard() {
  const stored = JSON.parse(localStorage.getItem("sm_user") || "{}");
  const [requests, setRequests] = useState([]);
  const API = process.env.REACT_APP_API_URL || "http://localhost:5000";
  const navigate = useNavigate();

  useEffect(() => {
    if (!stored.email) return;

    socket.emit("join", { email: stored.email, role: stored.role });

    // --- SOCKET: when new request is created
    socket.on("newRequest", (data) => {
      setRequests((prev) => [data, ...prev]);
    });

    // --- SOCKET: when a request gets updated (status change)
    socket.on("requestUpdated", (updated) => {
      setRequests((prev) => {
        // if request completed or declined, remove it
        if (updated.status === "completed" || updated.status === "declined") {
          return prev.filter((r) => r._id !== updated._id);
        }

        // otherwise update or add
        const exists = prev.find((r) => r._id === updated._id);
        if (exists) {
          return prev.map((r) => (r._id === updated._id ? updated : r));
        } else if (
          updated.status === "open" ||
          updated.assignedAgent === stored.email
        ) {
          return [updated, ...prev];
        }
        return prev;
      });
    });

    fetchRequests();

    return () => {
      socket.off("newRequest");
      socket.off("requestUpdated");
    };
  }, []);

  // --- FETCH INITIAL REQUESTS
  const fetchRequests = async () => {
    const res = await fetch(`${API}/api/requests`);
    const json = await res.json();

    // Only open + assigned to this agent, hide completed/declined
    const filtered = json.filter(
      (r) =>
        (r.status === "open" || r.assignedAgent === stored.email) &&
        r.status !== "completed" &&
        r.status !== "declined"
    );
    setRequests(filtered);
  };

  // --- UPDATE STATUS (accept/search/etc)
  const updateStatus = async (id, status) => {
    await fetch(`${API}/api/requests/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, agentEmail: stored.email }),
    });
  };

  // --- DECLINE REQUEST
  const declineRequest = async (id) => {
    await fetch(`${API}/api/requests/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "declined", agentEmail: stored.email }),
    });
  };

  const statusSteps = ["accepted", "searching", "found", "notified", "completed"];

  return (
    <div className="container">
      <button className="btn-back" onClick={() => navigate(-1)}>← Back</button>

      <header className="hero">
        <div style={{ padding: "40px 20px" }}>
          <h1>Agent Dashboard</h1>
          <p className="small">Logged in as: {stored.email}</p>
        </div>
      </header>

      <main className="container">
        <section>
          <h2 className="section-title">Requests</h2>
          <div className="grid">
            {requests.length === 0 ? (
              <p>No requests available.</p>
            ) : (
              requests.map((r) => (
                <div className="card" key={r._id}>
                  {r.imageBase64 && (
                    <img
                      src={r.imageBase64}
                      alt=""
                      style={{
                        width: "100%",
                        height: 150,
                        objectFit: "cover",
                        borderRadius: 8,
                      }}
                    />
                  )}

                  <h3>{r.description}</h3>
                  <p className="small"><strong>Market:</strong> {r.market}</p>
                  <p className="small"><strong>User:</strong> {r.userEmail}</p>
                  <p className="small"><strong>Type:</strong> {r.type}</p>
                  <p className="small"><strong>Status:</strong> {r.status}</p>

                  {/* Accept / Decline Buttons */}
                  {r.status === "open" && (
                    <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                      <button
                        className="btn-primary"
                        onClick={() => updateStatus(r._id, "accepted")}
                      >
                        Accept
                      </button>
                      <button
                        className="btn-danger"
                        onClick={() => declineRequest(r._id)}
                      >
                        Decline
                      </button>
                    </div>
                  )}

                  {/* If accepted, show full progress flow */}
                  {r.status !== "open" && r.assignedAgent === stored.email && (
                    <div style={{ marginTop: 10 }}>
                      <div
                        style={{
                          display: "flex",
                          gap: 6,
                          flexWrap: "wrap",
                          marginBottom: 8,
                        }}
                      >
                        {statusSteps.map((s) => (
                          <button
                            key={s}
                            className="btn-primary"
                            onClick={() => updateStatus(r._id, s)}
                            disabled={r.status === "completed"}
                          >
                            {s.charAt(0).toUpperCase() + s.slice(1)}
                          </button>
                        ))}
                      </div>

                      <div className="tracking">
                        {["Accepted", "Searching", "Product Found", "User Notified", "Order Finished"].map(
                          (label, i) => (
                            <div
                              key={i}
                              className={`step ${
                                statusSteps.indexOf(r.status) >= i ? "active" : ""
                              }`}
                            >
                              {label}
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
