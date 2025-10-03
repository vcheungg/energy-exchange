import React, { useState } from "react";
import NavBar from "../components/NavBar";
import "../styles/SignUp.css";

export default function SignUp() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    console.log("Profile created:", formData);
  }

  return (
    <div>
      <NavBar />
      <div className="signup-container">
        <div className="signup-box">
          <h1 className="signup-title">Create Your Profile</h1>
          <p className="signup-subtitle">
            Sign up to share your skills and learn new ones through Energy
            Exchange!
          </p>

          <form onSubmit={handleSubmit} className="signup-form">
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
            />
            <button type="submit">Create Profile</button>
          </form>
        </div>
      </div>
    </div>
  );
}
