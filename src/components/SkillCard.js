import React from "react";

export default function SkillCard({ skill, teacher }) {
  return (
    <div className="card p-3 shadow-sm">
      <h5>{skill}</h5>
      <p className="text-muted">Taught by: {teacher}</p>
      <button className="btn btn-outline-primary btn-sm">Request Lesson</button>
    </div>
  );
}
