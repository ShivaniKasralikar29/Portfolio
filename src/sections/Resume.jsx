
import React from "react";
import { FaDownload } from "react-icons/fa";
import "../styles/Resume.css";

function Resume() {
  return (
    <section id="resume">
      <div className="container text-center">

        <h2 className="section-title">
          My <span>Resume</span>
        </h2>

        <p className="resume-description">
          Interested in my qualifications and experience?
          Download my resume.
        </p>

        <a
          href="/resume/Shivani_Kasralikar_Resume.pdf"
          download
          className="btn resume-btn"
        >
          <FaDownload className="me-2" />
          Download Resume
        </a>

      </div>
    </section>
  );
}

export default Resume;
