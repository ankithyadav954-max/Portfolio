
import React from "react";
import "./Education.css";

function Education() {
  return (
    <section className="education-page">

      {/* Background Effects */}
      <div className="education-glow education-glow-one"></div>
      <div className="education-glow education-glow-two"></div>

      <div className="education-container">

        {/* ================= HEADER ================= */}
        <div className="education-header">

          <p className="education-label">
            MY JOURNEY
          </p>

          <h1>
            My <span>Education</span>
          </h1>

          <div className="education-line"></div>

          <p className="education-subtitle">
            My academic journey and the knowledge I have gained
            throughout my studies.
          </p>

        </div>


        {/* ================= EDUCATION TIMELINE ================= */}
        <div className="education-timeline">

          {/* Timeline Line */}
          <div className="timeline-line"></div>


          {/* ================= EDUCATION ITEM 1 ================= */}
          <div className="education-item">

            <div className="timeline-dot">
              <span></span>
            </div>

            <div className="education-card">

              <div className="education-card-top">

                <div className="education-icon">
                  🎓
                </div>

                <span className="education-status">
                  CURRENT
                </span>

              </div>

              <div className="education-year">
                2024 - Present
              </div>

              <h2>
                Computer Science
              </h2>

              <h3>
                Diploma / Computer Science Program
              </h3>

              <p>
                Currently pursuing my studies in Computer Science,
                developing a strong foundation in programming,
                software development, web technologies and
                computer fundamentals.
              </p>

              <div className="education-tags">

                <span>
                  Programming
                </span>

                <span>
                  Web Development
                </span>

                <span>
                  Computer Science
                </span>

              </div>

            </div>

          </div>


          {/* ================= EDUCATION ITEM 2 ================= */}
          <div className="education-item education-item-right">

            <div className="timeline-dot">
              <span></span>
            </div>

            <div className="education-card">

              <div className="education-card-top">

                <div className="education-icon">
                  📚
                </div>

                <span className="education-status completed">
                  COMPLETED
                </span>

              </div>

              <div className="education-year">
                Previous Education
              </div>

              <h2>
                School Education
              </h2>

              <h3>
                Secondary Education
              </h3>

              <p>
                Completed my school education and developed an
                interest in computers, mathematics, problem solving
                and technology.
              </p>

              <div className="education-tags">

                <span>
                  Mathematics
                </span>

                <span>
                  Computer Basics
                </span>

                <span>
                  Problem Solving
                </span>

              </div>

            </div>

          </div>


          {/* ================= CERTIFICATION ================= */}
          <div className="education-item">

            <div className="timeline-dot certificate-dot">
              <span>✓</span>
            </div>

            <div className="education-card certificate-card">

              <div className="education-card-top">

                <div className="education-icon">
                  🏆
                </div>

                <span className="education-status certificate">
                  CERTIFICATION
                </span>

              </div>

              <div className="education-year">
                Diploma Certification
              </div>

              <h2>
                Diploma Certification
              </h2>

              <h3>
                Computer Science
              </h3>

              <p>
                Certification related to my Computer Science studies,
                representing the knowledge and practical skills gained
                during my academic journey.
              </p>

              <div className="education-tags">

                <span>
                  Diploma
                </span>

                <span>
                  Computer Science
                </span>

                <span>
                  Technical Skills
                </span>

              </div>

            </div>

          </div>

        </div>


        {/* ================= SKILLS SUMMARY ================= */}
        <div className="education-summary">

          <div className="summary-header">

            <p>
              WHAT I'VE LEARNED
            </p>

            <h2>
              Knowledge & <span>Skills</span>
            </h2>

          </div>


          <div className="knowledge-grid">

            <div className="knowledge-card">

              <div className="knowledge-number">
                01
              </div>

              <h3>
                Programming
              </h3>

              <p>
                C, C++, Java and Python programming fundamentals.
              </p>

            </div>


            <div className="knowledge-card">

              <div className="knowledge-number">
                02
              </div>

              <h3>
                Web Technologies
              </h3>

              <p>
                HTML, CSS, JavaScript and React development.
              </p>

            </div>


            <div className="knowledge-card">

              <div className="knowledge-number">
                03
              </div>

              <h3>
                Problem Solving
              </h3>

              <p>
                Logical thinking, debugging and programming
                problem solving.
              </p>

            </div>


            <div className="knowledge-card">

              <div className="knowledge-number">
                04
              </div>

              <h3>
                Development
              </h3>

              <p>
                Building projects and gaining practical development
                experience.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Education;

