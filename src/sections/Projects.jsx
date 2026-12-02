
import React from "react";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import "../styles/Project.css";

const projects = [
  {
    id: 1,
    name: "ShopKart",
    category: "E-Commerce Website",
    description:
      "A responsive online shopping website with product listings, categories, and an attractive shopping interface.",
    technologies: ["React", "JavaScript", "Bootstrap", "CSS"],
    icon: "🛍️",
  },
  {
    id: 2,
    name: "Cinefinity",
    category: "Movie Website",
    description:
      "A movie discovery website designed to explore movies with an engaging and user-friendly interface.",
    technologies: ["React", "JavaScript", "Bootstrap", "CSS"],
    icon: "🎬",
  },
  {
    id: 3,
    name: "DriveNow",
    category: "Car Rental Website",
    description:
      "A car rental website where users can explore vehicles, search cars, and view booking details.",
    technologies: ["HTML", "CSS", "JavaScript"],
    icon: "🚗",
  },
  {
    id: 4,
    name: "Glamora",
    category: "Beauty Store",
    description:
      "A beauty shopping website featuring skincare and makeup products with a clean shopping interface.",
    technologies: ["HTML", "CSS", "Bootstrap", "JavaScript"],
    icon: "💄",
  },
];

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-heading">
          <p className="project-subtitle">WHAT I HAVE BUILT</p>
          <h2>My <span>Projects</span></h2>
          <p>
            Explore some of my projects and practical development work.
          </p>
        </div>

        <div className="row g-4">
          {projects.map((project) => (
            <div className="col-md-6 col-lg-6" key={project.id}>
              <div className="project-card">
                <div className="project-visual">
                  <span>{project.icon}</span>
                  <h3>{project.name}</h3>
                </div>

                <div className="project-content">
                  <p className="project-category">
                    {project.category}
                  </p>

                  <h4>{project.name}</h4>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="project-tech">
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    <span className="project-link-label">
                      <FaGithub /> Project
                    </span>
                    <span className="project-link-label">
                      <FaExternalLinkAlt /> Preview
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
