
import React from "react";
import "../styles/About.css";

function About() {
  return (
    <section id="about">
      <div className="container">

        <h2 className="section-title">
          About <span>Me</span>
        </h2>

        <div className="about-card">
          <p>
            Hello! I'm Shivani Kasralikar, currently pursuing
            M.Sc. Computer Science in Pune.

            I am passionate about web development and software
            development. I enjoy building responsive websites
            and interactive applications using modern technologies.
          </p>

          <p>
            My technical skills include HTML, CSS, JavaScript,
            React, Bootstrap, Java, C, C++, C# and SQL.

            I continuously improve my technical knowledge
            through practical projects and learning.
          </p>

          <h5>Education</h5>
          <p>
            M.Sc. Computer Science – SPPU, Pune (2026–Present)
          </p>

          <p>
            B.Sc. Computer Science – SRTMU, Nanded (2023–2026)
          </p>

        </div>
      </div>
    </section>
  );
}

export default About;
