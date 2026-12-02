import React from "react";
import "../styles/Skills.css";

function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Bootstrap",
    "Java",
    "SQL",
    "Git & GitHub"
  ];

  return (
    <section id="skills" className="container py-5">
      <h2 className="text-center mb-4">
        My <span>Skills</span>
      </h2>

      <div className="row g-3">
        {skills.map((skill, index) => (
          <div className="col-6 col-md-3" key={index}>
            <div className="card text-center p-3">
              {skill}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;