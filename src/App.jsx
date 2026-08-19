import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link,
} from "react-router-dom";

import "./App.css";

import About from "./About";
import Education from "./Education";
import Project from "./Project";
import Skill from "./Skill";

/* ================= HOME PAGE ================= */

function Home() {
  return (
    <section className="home-page">

      <div className="home-glow home-glow-one"></div>
      <div className="home-glow home-glow-two"></div>

      <div className="home-container">

        {/* LEFT SIDE */}
        <div className="home-content">

          <p className="home-small-title">
            &lt; Hello World /&gt;
          </p>

          <h1>
            Hi, I'm <span>Ankith</span>
          </h1>

          <h2>
            Computer Science Student
          </h2>

          <p className="home-description">
            I'm a Computer Science student passionate about programming,
            web development, software development and building modern
            digital experiences.
          </p>

          <div className="home-buttons">

            <Link to="/projects" className="btn primary-btn">
              View Projects
              <span>→</span>
            </Link>

            <Link to="/contact" className="btn secondary-btn">
              Contact Me
            </Link>

          </div>

        </div>


        {/* RIGHT SIDE - CODE CARD */}
        <div className="code-card">

          <div className="code-top">

            <div className="window-buttons">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <p>portfolio.jsx</p>

          </div>


          <div className="code-body">

            <p>
              <span className="purple">const</span>{" "}
              <span className="blue">student</span> = {"{"}
            </p>

            <p className="indent">
              name:{" "}
              <span className="green">
                "Ankith"
              </span>,
            </p>

            <p className="indent">
              field:{" "}
              <span className="green">
                "Computer Science"
              </span>,
            </p>

            <p className="indent">
              languages: [
            </p>

            <p className="double-indent">
              <span className="green">"C"</span>,
              <span className="green"> "C++"</span>,
            </p>

            <p className="double-indent">
              <span className="green">"Java"</span>,
              <span className="green"> "Python"</span>
            </p>

            <p className="indent">
              ]
            </p>

            <p>
              {"};"}
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}


/* ================= CONTACT PAGE ================= */

function Contact() {
  return (
    <section className="contact-page">

      <div className="page-title">

        <p>GET IN TOUCH</p>

        <h1>
          Let's <span>Connect</span>
        </h1>

        <div className="title-line"></div>

        <p className="page-subtitle">
          Have a question, project idea, or just want to say hello?
          Feel free to contact me.
        </p>

      </div>


      <div className="contact-grid">

        <div className="contact-card">

          <div className="contact-icon">
            ✉
          </div>

          <h3>Email</h3>

          <p>
          -yadavankith848@gmail.com
          </p>

          <a
            href="mailto:yadavankith848@gmail.com"
            className="contact-link"
          >
            Send Email →
          </a>

        </div>


        <div className="contact-card">

          <div className="contact-icon">
            ☎
          </div>

          <h3>Phone</h3>

          <p>
            +91 9035314762
          </p>

          <span className="contact-link">
            Contact Me →
          </span>

        </div>


        <div className="contact-card">

          <div className="contact-icon">
            &lt;/&gt;
          </div>

          <h3>GitHub</h3>

          <p>
            github.com/ankithyadav954-max
          </p>

          <a
            href="https://github.com/ankithyadav954-max"
            className="contact-link"
            onClick={(e) => e.preventDefault()}
          >
            View GitHub →
          </a>

        </div>

      </div>

    </section>
  );
}


/* ================= NAVBAR ================= */

function Navbar() {
  return (
    <header className="navbar">

      <div className="nav-container">

        {/* LOGO */}
        <Link to="/" className="logo">

          <span>&lt;</span>
          Ankith
          <span>/&gt;</span>

        </Link>


        {/* NAVIGATION */}
        <nav className="nav-menu">

          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive
                ? "nav-link active"
                : "nav-link"
            }
          >
            Home
          </NavLink>


          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive
                ? "nav-link active"
                : "nav-link"
            }
          >
            About
          </NavLink>


          <NavLink
            to="/skills"
            className={({ isActive }) =>
              isActive
                ? "nav-link active"
                : "nav-link"
            }
          >
            Skills
          </NavLink>


          <NavLink
            to="/education"
            className={({ isActive }) =>
              isActive
                ? "nav-link active"
                : "nav-link"
            }
          >
            Education
          </NavLink>


          <NavLink
            to="/projects"
            className={({ isActive }) =>
              isActive
                ? "nav-link active"
                : "nav-link"
            }
          >
            Projects
          </NavLink>


          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive
                ? "nav-link active"
                : "nav-link"
            }
          >
            Contact
          </NavLink>

        </nav>

      </div>

    </header>
  );
}


/* ================= FOOTER ================= */

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* FOOTER BRAND */}
        <div className="footer-brand">

          <Link to="/" className="footer-logo">
            <span>&lt;</span>
            Ankith
            <span>/&gt;</span>
          </Link>

          <p>
            Computer Science Student & Developer
          </p>

        </div>


        {/* FOOTER LINKS */}
        <div className="footer-column">

          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/skills">Skills</Link>
          <Link to="/education">Education</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/contact">Contact</Link>

        </div>


        {/* FOOTER SOCIAL */}
        <div className="footer-column">

          <h3>Social</h3>

          <a
            href="#"
            onClick={(e) => e.preventDefault()}
          >
            GitHub
          </a>

          <a
            href="#"
            onClick={(e) => e.preventDefault()}
          >
            LinkedIn
          </a>

          <a
            href="#"
            onClick={(e) => e.preventDefault()}
          >
            Instagram
          </a>

        </div>

      </div>


      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} Ankith. All Rights Reserved.
        </p>

        <p>
          Built with React ⚡
        </p>

      </div>

    </footer>
  );
}


/* ================= MAIN APP ================= */

function App() {

  return (
    <BrowserRouter>

      <div className="app">

        <Navbar />


        <main>

          <Routes>

            {/* HOME */}
            <Route
              path="/"
              element={<Home />}
            />


            {/* ABOUT */}
            <Route
              path="/about"
              element={<About />}
            />


            {/* SKILLS */}
            <Route
              path="/skills"
              element={<Skill />}
            />


            {/* EDUCATION */}
            <Route
              path="/education"
              element={<Education />}
            />


            {/* PROJECTS */}
            <Route
              path="/projects"
              element={<Project />}
            />


            {/* CONTACT */}
            <Route
              path="/contact"
              element={<Contact />}
            />

          </Routes>

        </main>


        <Footer />

      </div>

    </BrowserRouter>
  );
}

export default App;