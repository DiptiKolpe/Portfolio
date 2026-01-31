import React from "react";
import "./ProjectCard.css";

export default function ProjectCard({ title, desc }) {
  return (
    <div className="project-card">
      <h2 className="project-title">{title}</h2>
      <p className="project-desc">{desc}</p>
    </div>
  );
}
