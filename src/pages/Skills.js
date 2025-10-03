import React, { useState } from "react";
import NavBar from "../components/NavBar";
import "../styles/Skills.css";

function SkillCard({ skill, teacher }) {
  return (
    <div className="skill-card">
      <h3>{skill}</h3>
      <p>Teacher: {teacher}</p>
    </div>
  );
}

export default function SkillsPage() {
  const [skills] = useState([
    { skill: "Swimming", teacher: "Alice" },
    { skill: "Boxing", teacher: "Bob" },
    { skill: "Muay Thai", teacher: "Charlie" },
    { skill: "Mobility Work", teacher: "Dana" },
    { skill: "Yoga", teacher: "Eve" },
    { skill: "Guitar", teacher: "Frank" },
    { skill: "Coding", teacher: "Grace" },
    { skill: "Bicycling", teacher: "Hank" },
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  const filteredSkills = skills.filter((skillItem) =>
    skillItem.skill.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <NavBar />
      <div className="skills-container">
        <h1 className="skills-title">Find a Skill</h1>
        <input
          type="text"
          placeholder="Type a skill..."
          className="skills-search-input"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <div className="skills-grid">
          {filteredSkills.map((skillItem, index) => (
            <SkillCard
              key={index}
              skill={skillItem.skill}
              teacher={skillItem.teacher}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
