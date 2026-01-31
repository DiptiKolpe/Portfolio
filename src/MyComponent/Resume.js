import React from "react";
import "./Resume.css";

export default function Resume() {
  return (
    <div className="resume-wrapper">
      <div className="resume-container">

        {/* HEADER */}
        <h1 className="resume-name">Dipti Kolpe</h1>
        <div className="resume-contact">
          <p>📞 +91-9356561914</p>
          <p>📧 diptikolpe2605@gmail.com</p>
          <p>
            🔗{" "}
            <a
              href="https://www.linkedin.com/in/diptikolpe"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn Profile
            </a>
          </p>
        </div>

        <hr />

        {/* SUMMARY */}
        <section>
          <h2 className="section-title">Summary</h2>
          <p className="section-text">
            Computer Engineering fresher with skills in C++ and web development,
            and a strong foundation in Data Structures and Algorithms.
            Passionate about learning new technologies and building innovative
            solutions. Actively seeking opportunities to enhance technical
            skills and gain real-world experience while contributing to
            impactful projects.
          </p>
        </section>

        <hr />

        {/* SKILLS */}
        <section>
          <h2 className="section-title">Skills</h2>
          <ul className="list">
            <li>
              <b>Programming:</b> C++, React, JavaScript, SQL
            </li>
            <li>
              <b>Web Development:</b> Front-end Development, Responsive Design
            </li>
            <li>
              <b>Soft Skills:</b> Adaptability, Problem Solving
            </li>
          </ul>
        </section>

        <hr />

        {/* PROJECTS */}
        <section>
          <h2 className="section-title">Projects</h2>
          <ul className="list">
            <li>
              <b>
                Freelancing Website | React, Node.js, Express.js, MySQL
              </b>
              <p>
                • Developed a freelancing platform that connects freelancers
                with clients looking to get work done.
              </p>
              <p>
                • Enabled freelancers to browse and like job postings based on
                their skills and interests.
              </p>
              <p>
                • Allowed clients to post job requirements and find suitable
                freelancers.
              </p>
              <p>
                • Stored user, job, and interaction data in a MySQL database and
                wrote SQL queries for efficient data retrieval.
              </p>
            </li>

            <li>
              <b>Bank Management System | C++, OOP, SQLite</b>
              <p>
                • Developed a console-based banking application to manage user
                accounts, balances, and transactions.
              </p>
              <p>
                • Applied Object-Oriented Programming concepts such as classes
                and encapsulation for modular design.
              </p>
              <p>
                • Integrated SQLite database for persistent storage of account
                and transaction details.
              </p>
            </li>
          </ul>
        </section>

        <hr />

        {/* ACHIEVEMENTS */}
        <section>
          <h2 className="section-title">Achievements & Certifications</h2>
          <ul className="list">
            <li>
              <b>IEEE Research Paper (Dec 2024):</b> Co-authored “Enhancing Trust
              and Privacy in Edge and Cloud Computing through Blockchain”,
              presented at an IEEE Conference.
            </li>
            <li>
              <b>Web Development with React – Coursera (2024)</b>
            </li>
            <li>
              <b>Object Oriented Programming in C++ – Coursera (Nov 2023)</b>
            </li>
          </ul>
        </section>

        <hr />

        {/* EDUCATION */}
        <section>
          <h2 className="section-title">Education</h2>
          <p>
            <b>B.Tech – Computer Engineering</b>
          </p>
          <p>Sanjivani College of Engineering, Kopargaon</p>
          <p>
            <b>Expected Graduation:</b> 2026 &nbsp; | &nbsp;
            <b>CGPA:</b> 8.0 / 10
          </p>

          <br />

          <p>
            <b>12th Grade (HSC)</b> – Godavari College, Ravande (2022)
          </p>
          <p>
            <b>Percentage:</b> 84.60%
          </p>

          <br />

          <p>
            <b>10th Grade (SSC)</b> – Radhabai Kale Kanya Vidya Mandir,
            Kolpewadi (2020)
          </p>
          <p>
            <b>Percentage:</b> 92%
          </p>
        </section>

        <hr />

        {/* EXTRA ACTIVITIES */}
        <section>
          <h2 className="section-title">Extra Curricular Activity</h2>
          <p>
            <b>NSS Volunteer (Aug 2023 – Present)</b>
          </p>
          <p>Sanjivani College of Engineering</p>
          <ul className="list">
            <li>
              Participated in campus and community cleanliness drives under the
              National Service Scheme (NSS).
            </li>
            <li>
              Assisted students and parents during the admission process by
              providing guidance and form-filling support.
            </li>
          </ul>
        </section>

      </div>
    </div>
  );
}
