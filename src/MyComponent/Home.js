import React from "react";
import "./Home.css";
import profile from "./profile_resized.jpg";

export default function Home() {
  return (
    <div className="hero-section">

      {/* LEFT SIDE IMAGE */}
      <div className="hero-left">
        <img src={profile} alt="Dipti" className="hero-img" />
      </div>

      {/* RIGHT SIDE TEXT */}
      <div className="hero-right">
       
        <h1 className="hero-title">
          I’m Dipti Kolpe, an Aspiring Software Developer.
        </h1>

        <p className="hero-text">
        I love creating modern and user-friendly web applications. I’m currently
         learning full-stack web development using React, and building hands-on 
         projects to gain practical experience.
        </p>
      </div>

    </div>
  );
}
