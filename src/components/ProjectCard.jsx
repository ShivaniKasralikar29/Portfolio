
import React from "react";

function ProjectCard({ title, description, image, tech, link }) {
  return (
    <div className="col-md-6 col-lg-6 mb-4">
      <div className="project-card">

        <img src={image} alt={title} loading="lazy" />

        <div className="p-4">
          <h4>{title}</h4>

          <p>{description}</p>

          <p className="tech-text">{tech}</p>

          <a href={link} target="_blank" rel="noreferrer">
            View Project →
          </a>
        </div>

      </div>
    </div>
  );
}

export default ProjectCard;
