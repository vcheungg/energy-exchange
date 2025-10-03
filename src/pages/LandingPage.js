import React from "react";
import NavBar from "../components/NavBar";
import { Link } from "react-router-dom";
import "../styles/LandingPage.css";

export default function LandingPage() {
  return (
    <div>
      <NavBar />
      <div className="landing-container">
        <h1 className="landing-title">Energy Exchange</h1>
        <p className="landing-subtitle">
          Trade one hour of your time teaching a skill for one hour learning a
          new one. Connect, share, and grow your skills with people in your
          city.
        </p>

        <ul className="landing-list">
          <li>💡 Learn something new while teaching what you know.</li>
          <li>⏳ 1 hour taught = 1 credit earned.</li>
          <li>📅 Create a profile and set your availability.</li>
          <li>📍 Choose matches by distance and preferences.</li>
          <li>🤝 Meet like-minded people and exchange skills!</li>
        </ul>

        <Link to="/sign-up" className="landing-btn">
          Get Started
        </Link>
      </div>
    </div>
  );
}
