import React from "react";
import "./Contact.css";

export default function Contact() {
  return (
    <div className="contact-section">

      <div className="contact-container">
        <h1 className="contact-title">Contact Me</h1>

        <p className="contact-subtitle">
          Feel free to reach out for collaborations, opportunities, or just to say hello!
        </p>

        <form className="contact-form">
          
          <div className="form-group">
            <label>Your Name</label>
            <input type="text" placeholder="Enter your name" />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input type="email" placeholder="Enter your email" />
          </div>

          <div className="form-group">
            <label>Your Message</label>
            <textarea placeholder="Write your message..." rows="5"></textarea>
          </div>

          <button className="contact-btn">Send Message</button>

        </form>
      </div>

    </div>
  );
}
