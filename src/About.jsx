import React from "react";
import "./About.css";

function About() {
  return (
    <section className="about-page">

      {/* Background Effects */}
      <div className="about-glow about-glow-one"></div>
      <div className="about-glow about-glow-two"></div>

      <div className="about-container">

        {/* ================= PAGE HEADER ================= */}
        <div className="about-header">

          <p className="about-label">
            ABOUT ME
          </p>

          <h1>
            Know <span>About Me</span>
          </h1>

          <div className="about-line"></div>

          <p className="about-subtitle">
            A little introduction about my journey, interests and
            passion for technology.
          </p>

        </div>


        {/* ================= MAIN CONTENT ================= */}
        <div className="about-content">

          {/* LEFT - PROFILE CARD */}
          <div className="about-profile-card">

            <div className="profile-circle">
              <span>&lt;/&gt;</span>
            </div>

            <h2>
              Ankit
            </h2>

            <p className="profile-role">
              Computer Science Student
            </p>

            <div className="profile-line"></div>

            <p className="profile-description">
              Passionate about programming, web development and
              learning new technologies.
            </p>

          </div>


          {/* RIGHT - ABOUT TEXT */}
          <div className="about-text">

            <span className="hello-text">
              Hello, I'm Ankit 👋
            </span>

            <h2>
              I'm a Computer Science student who loves
              <span> building things with code.</span>
            </h2>

            <p>
              I am a Computer Science student with an interest in
              software development, web development and programming.
              I enjoy understanding how technology works and using
              what I learn to create useful projects.
            </p>

            <p>
              Throughout my studies, I have explored programming
              languages such as C, C++, Java and Python. I have also
              been learning web technologies and modern development
              tools to improve my practical skills.
            </p>

            <p>
              My goal is to continuously improve my technical
              knowledge, work on interesting projects and develop
              solutions that are simple, useful and effective.
            </p>


            {/* INFO GRID */}
            <div className="about-info-grid">

              <div className="info-item">
                <span className="info-title">
                  Name
                </span>

                <span className="info-value">
                  Ankit
                </span>
              </div>


              <div className="info-item">
                <span className="info-title">
                  Field
                </span>

                <span className="info-value">
                  Computer Science
                </span>
              </div>


              <div className="info-item">
                <span className="info-title">
                  Languages
                </span>

                <span className="info-value">
                  C, C++, Java, Python
                </span>
              </div>


              <div className="info-item">
                <span className="info-title">
                  Interest
                </span>

                <span className="info-value">
                  Web Development
                </span>
              </div>

            </div>

          </div>

        </div>


        {/* ================= HIGHLIGHTS ================= */}
        <div className="about-highlights">

          <div className="highlight-card">

            <div className="highlight-icon">
              &lt;/&gt;
            </div>

            <h3>
              Programming
            </h3>

            <p>
              Building a strong foundation in multiple programming
              languages and problem solving.
            </p>

          </div>


          <div className="highlight-card">

            <div className="highlight-icon">
              ◈
            </div>

            <h3>
              Web Development
            </h3>

            <p>
              Creating responsive and modern websites using
              current web technologies.
            </p>

          </div>


          <div className="highlight-card">

            <div className="highlight-icon">
              ⚡
            </div>

            <h3>
              Continuous Learning
            </h3>

            <p>
              Always exploring new technologies and improving
              my development skills.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;