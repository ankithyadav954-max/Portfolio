import React from "react";
import "./Skill.css";

function Skill() {
  const skills = [
    { name: "C", level: 85 },
    { name: "C++", level: 80 },
    { name: "Java", level: 75 },
    { name: "Python", level: 85 },
    { name: "HTML", level: 90 },
    { name: "CSS", level: 85 },
    { name: "JavaScript", level: 75 },
    { name: "React", level: 70 },
  ];

  return (
    <section className="skills" id="skills">
      <div className="skills-container">

        <div className="skills-heading">
          <p className="skills-label">My Skills</p>

          <h2>
            Skills & <span>Technologies</span>
          </h2>

          <div className="skills-line"></div>

          <p className="skills-description">
            Here are some of the programming languages and technologies
            I have learned and worked with during my studies and projects.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div
              className="skill-card"
              key={skill.name}
              style={{ "--delay": `${index * 0.1}s` }}
            >
              <div className="skill-top">
                <h3>{skill.name}</h3>
                <span>{skill.level}%</span>
              </div>

              <div className="skill-bar">
                <div
                  className="skill-progress"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skill;