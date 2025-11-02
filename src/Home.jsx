import React from "react";
import { useNavigate } from "react-router-dom";
import "./App.css"; // Keep your existing styling here

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <h1 className="home-title">
        Welcome to <span className="highlight">CredMate</span>
      </h1>
      <p className="home-subtitle">
        Save smart. Invest smarter.  
        The Gen-Z way to build money habits that actually work.
      </p>

      <div className="home-buttons">
        <button onClick={() => navigate("/savings")}>💰 Start Saving</button>
        <button onClick={() => navigate("/invest")}>📈 Start Investing</button>
      </div>

      <div className="tagline">
        <p>“Turn your pocket change into real goals.”</p>
      </div>

      {/* 🌟 Feature Section */}
      <div className="features-section">
        <div className="feature-card">
          <h3>💸 Smart Round-Offs</h3>
          <p>Automatically save the spare change from every payment you make — effortlessly building your savings.</p>
        </div>

        <div className="feature-card">
          <h3>🎯 Goal-Based Saving</h3>
          <p>Set personal saving goals and track progress visually until you reach them — one step at a time.</p>
        </div>

        <div className="feature-card">
          <h3>🚀 Easy Investing</h3>
          <p>Start SIPs directly from your savings pool and grow your money with zero financial jargon.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
