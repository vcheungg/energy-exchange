import React, { useState, useRef } from "react";
import NavBar from "../components/NavBar";
import "../styles/ProfilePage.css";

export default function ProfilePage() {
  const [profile, setProfile] = useState({
    name: "",
    bio: "",
    skillsOffered: "",
    skillsWanted: "",
  });

  const [savedProfile, setSavedProfile] = useState(null);

  const previewRef = useRef(null);

  function handleChange(event) {
    const { name, value } = event.target;
    setProfile({ ...profile, [name]: value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSavedProfile(profile);

    if (previewRef.current) {
      previewRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div>
      <NavBar />
      <div className="profile-container">
        <div className="profile-box">
          <h1 className="profile-title">My Profile</h1>
          <p className="profile-subtitle">
            Share what you can teach, and what you'd love to learn!
          </p>

          <form onSubmit={handleSubmit} className="profile-form">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={profile.name}
              onChange={handleChange}
            />

            <label htmlFor="bio">About Me</label>
            <textarea
              name="bio"
              placeholder="Tell us about yourself..."
              value={profile.bio}
              onChange={handleChange}
            />

            <label htmlFor="skillsOffered">Skills I Can Teach</label>
            <input
              type="text"
              name="skillsOffered"
              placeholder="e.g. Guitar, Cooking"
              value={profile.skillsOffered}
              onChange={handleChange}
            />

            <label htmlFor="skillsWanted">Skills I Want to Learn</label>
            <input
              type="text"
              name="skillsWanted"
              placeholder="e.g. Web Development, Spanish"
              value={profile.skillsWanted}
              onChange={handleChange}
            />

            <button type="submit">Save Profile</button>
          </form>
        </div>

        {/* Profile Preview Section */}
        {savedProfile && (
          <div className="profile-preview" ref={previewRef}>
            <h2>{savedProfile.name}</h2>
            <p>
              <strong>About Me:</strong> {savedProfile.bio}
            </p>
            <p>
              <strong>Skills I Can Teach:</strong> {savedProfile.skillsOffered}
            </p>
            <p>
              <strong>Skills I Want to Learn:</strong>{" "}
              {savedProfile.skillsWanted}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
