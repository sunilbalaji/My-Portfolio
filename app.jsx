import { useState, useEffect } from "react";
import "./App.css";

const SKILLS = [
  "HTML & CSS",
  "Python",
  "Java / C++",
  "SQL / Databases",
  "Git & GitHub",
  "Figma",
  "Canva",
  "React",
];

const PROJECTS = [
  {
    title: "TORO Bus Application",
    description:
      "A bus application designed to make transit tracking, route details, and daily commuting easier and more organized.",
    link: "https://github.com/sunilbalaji",
  },
  {
    title: "Smart Crowd Monitoring System",
    description:
      "A system focused on tracking and analyzing crowd density to support safer, smarter space management.",
    link: "https://github.com/sunilbalaji",
  },
  {
    title: "Phishing Detection",
    description:
      "A security-focused project built to identify and flag suspicious links or phishing attempts before they cause harm.",
    link: "https://github.com/sunilbalaji",
  },
];

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function App() {
  const [activeSlide, setActiveSlide] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formStatus, setFormStatus] = useState("");

  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const goToSlide = (id) => {
    setActiveSlide(id);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus(
      `Thanks, ${formData.name}! Your message has been received (demo mode).`
    );
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="app-wrapper">
      {/* Navigation Bar */}
      <header className="navbar">
        <button className="logo" onClick={() => goToSlide("home")}>
          SUNIL B.
        </button>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeSlide === item.id ? "active" : ""}`}
              onClick={() => goToSlide(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="icon-btn"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle dark mode"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
          <button
            className="icon-btn menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>
      </header>

      {/* Main Slide Content */}
      <main className="slides-container">
        {activeSlide === "home" && (
          <section className="slide">
            <div className="hero">
              <p className="subtitle">Hi, I'm</p>
              <h1>SUNIL B</h1>
              <p className="tagline">
                Computer Science and Engineering student at VCET who enjoys
                exploring new technologies and building practical solutions.
              </p>
              <div className="hero-buttons">
                <button
                  className="btn btn-primary"
                  onClick={() => goToSlide("projects")}
                >
                  View My Projects
                </button>
                <button
                  className="btn btn-outline"
                  onClick={() => goToSlide("contact")}
                >
                  Get In Touch
                </button>
              </div>
            </div>
          </section>
        )}

        {activeSlide === "about" && (
          <section className="slide">
            <h2>About Me</h2>
            <p className="about-text">
              I am pursuing Computer Science and Engineering at VCET. I love
              learning how modern software systems work, experimenting with new
              technologies, and turning ideas into clean, useful applications.
            </p>
            <div className="slide-nav">
              <button
                className="btn btn-outline"
                onClick={() => goToSlide("home")}
              >
                ← Home
              </button>
              <button
                className="btn btn-primary"
                onClick={() => goToSlide("skills")}
              >
                Skills →
              </button>
            </div>
          </section>
        )}

        {activeSlide === "skills" && (
          <section className="slide">
            <h2>Skills &amp; Tools</h2>
            <div className="skills">
              {SKILLS.map((skill) => (
                <span key={skill} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
            <div className="slide-nav">
              <button
                className="btn btn-outline"
                onClick={() => goToSlide("about")}
              >
                ← About
              </button>
              <button
                className="btn btn-primary"
                onClick={() => goToSlide("projects")}
              >
                Projects →
              </button>
            </div>
          </section>
        )}

        {activeSlide === "projects" && (
          <section className="slide">
            <h2>Projects</h2>
            <div className="projects-grid">
              {PROJECTS.map((project) => (
                <article key={project.title} className="project-card">
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                  <div className="project-links">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub →
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <div className="slide-nav">
              <button
                className="btn btn-outline"
                onClick={() => goToSlide("skills")}
              >
                ← Skills
              </button>
              <button
                className="btn btn-primary"
                onClick={() => goToSlide("contact")}
              >
                Contact →
              </button>
            </div>
          </section>
        )}

        {activeSlide === "contact" && (
          <section className="slide">
            <h2>Contact</h2>
            <p className="about-text">
              Feel free to reach out for collaborations, project discussions, or
              opportunities.
            </p>

            <div className="contact-links">
              <a
                href="mailto:sunilsiva958539@gmail.com"
                className="contact-chip"
              >
                sunilsiva958539@gmail.com
              </a>
              <a
                href="https://github.com/sunilbalaji"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-chip"
              >
                github.com/sunilbalaji
              </a>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
              />
              <textarea
                rows="4"
                placeholder="Your Message"
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                required
              />
              <button type="submit" className="btn btn-primary">
                Send Message
              </button>
              {formStatus && <p className="form-status">{formStatus}</p>}
            </form>

            <div className="slide-nav">
              <button
                className="btn btn-outline"
                onClick={() => goToSlide("projects")}
              >
                ← Projects
              </button>
              <button
                className="btn btn-outline"
                onClick={() => goToSlide("home")}
              >
                Back to Home
              </button>
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        <p>
          &copy; {new Date().getFullYear()} SUNIL B. Built with React &amp; Vite.
        </p>
      </footer>
    </div>
  );
}