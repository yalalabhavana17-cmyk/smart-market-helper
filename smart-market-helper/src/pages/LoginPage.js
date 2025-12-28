// src/pages/LoginPage.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import socket from "../socket";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("user");
  const nav = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    if (!email) return alert("Enter email");
    // store simple session
    const user = { email, role };
    localStorage.setItem("sm_user", JSON.stringify(user));

    // join socket room
    socket.emit("join", { email, role });

    // redirect
    if (role === "agent") nav("/agent");
    else nav("/user");
  };

  return (
    <div className="container">
      <div className="card login-card">
        <h2>Login</h2>
        <form onSubmit={submit}>
          <label>Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@domain.com" />
          <div className="role-row">
            <label className="small"><input type="radio" checked={role === "user"} onChange={() => setRole("user")} /> User</label>
            <label className="small"><input type="radio" checked={role === "agent"} onChange={() => setRole("agent")} /> Local Market Agent</label>
          </div>
          <button className="btn-primary" type="submit">Continue</button>
        </form>
      </div>
    </div>
  );
}
