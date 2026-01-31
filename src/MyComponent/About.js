import React from "react";
import "./About.css";
import profile from "./About_profile.jpg";

export default function About() {
  return (
    <div className="about-section">

      {/* LEFT SIDE: Image */}
      <div className="about-left fadeIn">
        <img src={profile} alt="Dipti" className="about-img" />
      </div>

      {/* RIGHT SIDE: About Me */}
      <div className="about-right fadeIn">
        <h1 className="about-title">About Me</h1>

        <p className="about-text">
          I’m Dipti Kolpe, an aspiring software developer with a passion for
          creating clean and user-friendly web applications. I enjoy learning
          modern web technologies and improving my  development skills.
        </p>

        <p className="about-text">
          I love turning ideas into meaningful and beautiful interfaces. I am
          focused, consistent, and continuously working on projects that help me
          grow and explore the world of software development.
        </p>

      

        {/* SKILLS */}
        <h3 className="skills-title">Skills</h3>

        <div className="skills-tag-box">
          <span className="skill-tag"> ⚛ React</span>
          <span className="skill-tag"> SQL</span>
          <span className="skill-tag"> Nodejs</span>
          <span className="skill-tag"> Express js</span>
          <span className="skill-tag"> C++ </span>
        </div>

        {/* EDUCATION */}
        <h3 className="skills-title">Education</h3>

        <div className="education-card">
          <h4>Sanjivani College of Engineering</h4>
          <p>B.Tech in Computer Engineering</p>
          <p className="edu-year">2022 – 2026</p>
        </div>

      </div>
    </div>
  );
}
