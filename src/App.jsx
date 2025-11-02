import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import SavingsApp from "./SavingsApp";
import Investment from "./Investment";
import "./App.css";

export default function App() {
  return (
    <Router>
      <div className="app-container">
        <nav className="navbar">
          <h2 className="logo">💸 CredMate</h2>
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/savings">Savings</Link></li>
            <li><Link to="/investment">Investment</Link></li>
          </ul>
        </nav>

        <div className="page-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/savings" element={<SavingsApp />} />
            <Route path="/investment" element={<Investment />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
