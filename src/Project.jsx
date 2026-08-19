import React from "react";
import "./Project.css";

function Project() {
  const projects = [
    {
      number: "01",
      title: "Jarvis Voice Assistant",
      description:
        "A Python-based voice assistant that can listen to commands and perform useful computer tasks.",
      tech: ["Python"],
    },
    {
      number: "02",
      title: "Student Management System",
      description:
        "A simple application designed to manage student information, records, and basic academic details.",
      tech: ["Java", "MySQL"],
    },
    {
      number: "03",
      title: "Portfolio Website",
      description:
        "A modern personal portfolio website showcasing my skills, projects, education, and programming knowledge.",
      tech: ["HTML", "CSS", "JavaScript", "React"],
    },
    {
      number: "04",
      title: "Web Development Project",
      description:
        "A responsive website created to practice modern web design, layouts, animations, and interactive components.",
      tech: ["HTML", "CSS", "JavaScript"],
    },
  ];

  return (
    <section className="projects" id="projects">
      <div className="projects-container">

        {/* Heading */}
        <div className="projects-heading">
          <p className="projects-label">My Work</p>

          <h2>
            My <span>Projects</span>
          </h2>

          <div className="projects-line"></div>

          <p className="projects-description">
            Here are some of the projects I have created while learning
            programming and web development.
          </p>
        </div>

        {/* Project Cards */}
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div
              className="project-card"
              key={project.number}
              style={{ "--delay": `${index * 0.12}s` }}
            >
              <div className="project-number">
                {project.number}
              </div>

              <div className="project-content">
                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                <button className="project-btn">
                  View Project
                  <span>→</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Project;