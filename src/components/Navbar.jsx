
import React from "react";
import { FaCode } from "react-icons/fa";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top portfolio-nav">
      <div className="container">

        <a className="navbar-brand fw-bold" href="#home">
          <FaCode className="me-2" />
          Shivani<span className="brand-color">.</span>
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#portfolioMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="portfolioMenu">
          <ul className="navbar-nav ms-auto">

            {["Home", "About", "Projects", "Skills", "Resume", "Contact"].map((item) => (
              <li className="nav-item" key={item}>
                <a className="nav-link" href={`#${item.toLowerCase()}`}>
                  {item}
                </a>
              </li>
            ))}

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
