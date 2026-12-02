
import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import "./../styles/Home.css";

function Home() {
  return (
    <section id="home" className="home-section">
      <div className="container">
        <div className="row align-items-center">

          <div className="col-lg-7">
            <p className="welcome-text">WELCOME TO MY PORTFOLIO</p>

            <h1>
              Hi, I'm <span>Shivani Kasralikar</span>
            </h1>

            <h3>Full-Stack Developer</h3>

            <p className="home-description">
              I am an M.Sc. Computer Science student passionate
              about web development and creating modern,
              responsive and user-friendly applications.
            </p>

            <a href="#projects" className="btn primary-btn">
              View My Projects
            </a>

            <a href="#contact" className="btn outline-btn">
              Contact Me
            </a>

            <div className="social-links mt-4">
              <a href="https://github.com/ShivaniKasralikar29"
                 target="_blank" rel="noreferrer">
                <FaGithub />
              </a>

              <a href="https://linkedin.com/in/shivanikasralikar29"
                 target="_blank" rel="noreferrer">
                <FaLinkedin />
              </a>
            </div>
          </div>

          <div className="col-lg-5 text-center mt-5 mt-lg-0">
            <img
              src="/images/profile.png"
              alt="Shivani profile"
              className="profile-image"
            />
          </div>

        </div>
      </div>
    </section>
  );
}

export default Home;
