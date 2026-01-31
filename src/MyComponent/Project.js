import React from "react";
import ProjectCard from "./ProjectCard";
import "./ProjectCard.css";

export default function Project() {
  return (
    <div className="project-container">

      <ProjectCard 
        title="Freelancing Website"
        desc="FreelancingHub is a freelancing website where freelers can browss jobs and clients 
        can search freelancer to assign there task .For this i have use React , Nodejs, Express js
         and SQL"
      />

      <ProjectCard 
        title="Expense Tracker"
        desc="Real-time expense tracker with CRUD operations, charts, and user authentication."
      />

      <ProjectCard 
        title="Bank Management System"
        desc="Console-based banking app using C++ with OOP and file handling."
      />

      <ProjectCard 
        title="Portfolio Website"
        desc="A fully responsive glassmorphism portfolio website created with React."
      />

      <ProjectCard 
        title="Todo App"
        desc="A simple todo app using React hooks."
      />

      <ProjectCard 
        title="Weather App"
        desc="A weather app using live API for real-time weather updates."
      />

    </div>
  );
}
