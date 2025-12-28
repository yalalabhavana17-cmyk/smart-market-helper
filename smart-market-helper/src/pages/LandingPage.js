// src/pages/LandingPage.js
import React from "react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div>
      <header className="hero">
        <div className="hero-content">
          <h1>Smart Market Helper</h1>
          <p>Connect with local markets, request products, and find second-hand deals easily.</p>
          <Link to="/login"><button className="btn-primary">Get Started</button></Link>
        </div>
      </header>

      <main className="container">
        <section className="card">
          <h2>How it works</h2>
          <p className="kv">
            Choose your local market → Request a product or submit a second-hand buy request → Agents in that market will see it in their feed. When an agent accepts, you'll receive a real-time notification.
          </p>
        </section>
      </main>
    </div>
  );
}
