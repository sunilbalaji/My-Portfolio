import { useState, useEffect } from "react";
import "./App.css";

const SKILL_GROUPS = [
  {
    category: "Languages",
    items: [
      { name: "Python", level: "Intermediate", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "Java", level: "Intermediate", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
      { name: "C++", level: "Intermediate", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
      { name: "SQL", level: "Databases", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
    ],
  },
  {
    category: "Web & Frontend",
    items: [
      { name: "HTML5", level: "Core", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { name: "CSS3", level: "Core", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
      { name: "React", level: "Learning", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    ],
  },
  {
    category: "Tools & Design",
    items: [
      { name: "Git", level: "Version Control", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
      { name: "GitHub", level: "Collaboration", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
      { name: "Figma", level: "UI Design", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
      { name: "Canva", level: "Graphics", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg" },
    ],
  },
];

const PROJECTS = [
  {
    title: "TORO Bus Application",
    shortDesc:
      "A smart transit application designed to simplify daily commuting with live route tracking, stop schedules, and cleaner trip planning for students and regular passengers.",
    fullDesc:
      "The TORO Bus Application was built to solve everyday commuting friction. Instead of relying on guesswork or static timetables, passengers can browse routes, check estimated arrival times, and plan trips more reliably. The interface focuses on clarity and fast mobile-friendly navigation so users can find their next bus in just a couple of taps.",
    features: [
      "Route & stop explorer with organized schedule views",
      "Clean, mobile-first layout for quick on-the-go checks",
      "Structured data design ready for live GPS integration",
    ],
    tech: ["React", "JavaScript", "CSS", "REST API"],
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80",
    link: "https://github.com/sunilbalaji",
  },
  {
    title: "Smart Crowd Monitoring System",
    shortDesc:
      "An intelligent monitoring solution that tracks and analyzes crowd density in real time to help organizers manage busy spaces safely and prevent overcrowding.",
    fullDesc:
      "Designed for campuses, transit hubs, and public events, the Smart Crowd Monitoring System analyzes people density across designated zones and surfaces clear status indicators. By turning raw count data into easy-to-read visual alerts, administrators can act early to redistribute foot traffic and maintain safer environments.",
    features: [
      "Real-time density estimation and zone-level tracking",
      "Threshold alerts to flag overcrowding early",
      "Dashboard-ready insights for safer space management",
    ],
    tech: ["Python", "OpenCV", "SQL", "Dashboard UI"],
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
    link: "https://github.com/sunilbalaji",
  },
  {
    title: "Phishing Detection",
    shortDesc:
      "A cybersecurity tool built to inspect URLs and suspicious patterns, flagging potential phishing attempts before users share sensitive credentials.",
    fullDesc:
      "Phishing attacks remain one of the most common security threats online. This project analyzes URL characteristics, suspicious keywords, and structural anomalies to classify links as safe or potentially malicious. It helps everyday users pause and verify questionable websites before entering personal information.",
    features: [
      "Automated URL feature extraction and risk analysis",
      "Clear safe / suspicious classification feedback",
      "Focused on practical, everyday online safety",
    ],
    tech: ["Python", "Machine Learning", "Security", "Git"],
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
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
  const [selectedProject, setSelectedProject] = useState(null);
  const [copied, setCopied] = useState(false);

const copyEmail = () => {
  navigator.clipboard.writeText("sunilsiva958539@gmail.com");
  setCopied(true);
  setTimeout(() => setCopied(false), 2000);
};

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
    <div className="hero-grid">
      {/* Left: Intro & CTAs */}
      <div className="hero-content">
        <div className="availability-badge">
          <span className="status-dot" />
          Open for Internships &amp; Collaborations
        </div>

        <p className="subtitle">Hi, I&apos;m</p>
        <h1 className="hero-name">SUNIL B</h1>
        <p className="hero-role">
          CSE Student at <strong>VCET</strong> &amp; Aspiring Developer
        </p>

        <p className="tagline">
          I enjoy exploring modern technologies and building clean, practical
          solutions—from smart transit apps to cybersecurity tools.
        </p>

        <div className="hero-buttons">
          <button
            className="btn btn-primary"
            onClick={() => goToSlide("projects")}
          >
            View My Projects →
          </button>
          <button
            className="btn btn-outline"
            onClick={() => goToSlide("contact")}
          >
            Get In Touch
          </button>
        </div>

        <div className="hero-socials">
          <a
            href="https://github.com/sunilbalaji"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
          <span className="social-divider">·</span>
          <a href="mailto:sunilsiva958539@gmail.com">Email Me ↗</a>
        </div>
      </div>

      {/* Right: Visual Focus Card */}
      <div className="hero-visual">
        <div className="hero-card">
          <div className="hero-avatar">
            {/* Swap with <img src="/profile.jpg" alt="SUNIL B" /> later */}
            <span>SB</span>
          </div>
          <h3>Building Practical Tech</h3>
          <p>Focused on clean UI, structured code, and real-world impact.</p>

          <div className="hero-pills">
            <span>React</span>
            <span>Python</span>
            <span>Java</span>
            <span>SQL</span>
          </div>

          <div className="hero-mini-stats">
            <div>
              <strong>3+</strong>
              <span>Projects</span>
            </div>
            <div>
              <strong>VCET</strong>
              <span>B.E. CSE</span>
            </div>
            <div>
              <strong>10+</strong>
              <span>Tools</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
)}

{activeSlide === "about" && (
  <section className="slide">
    <h2>About Me</h2>
    <p className="section-intro">
      A little more about my background, what I enjoy building, and where I&apos;m headed.
    </p>

    {/* Top 2-column intro */}
    <div className="about-grid">
      <div className="about-avatar-card">
        <div className="about-avatar">
          {/* Replace with <img src="/profile.jpg" alt="SUNIL B" /> when ready */}
          <span>SB</span>
        </div>
        <h3 className="about-card-name">SUNIL B</h3>
        <p className="about-card-role">CSE Student · VCET</p>
        <a
          href="mailto:sunilsiva958539@gmail.com"
          className="btn btn-outline btn-sm"
        >
          Email Me
        </a>
      </div>

      <div className="about-bio-side">
        <p className="about-text">
          I&apos;m a Computer Science and Engineering student at{" "}
          <strong>VCET</strong> who loves turning real-world problems into
          clean, practical software. From transit apps and crowd monitoring to
          cybersecurity tools, I enjoy learning how modern systems work under
          the hood and building interfaces that feel simple and fast.
        </p>

        {/* Quick stats */}
        <div className="about-stats">
          <div className="stat-card">
            <span className="stat-value">3+</span>
            <span className="stat-label">Core Projects</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">VCET</span>
            <span className="stat-label">B.E. CSE</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">Open</span>
            <span className="stat-label">For Internships</span>
          </div>
        </div>
      </div>
    </div>

    {/* What I Focus On */}
    <h3 className="about-subtitle">What I Focus On</h3>
    <div className="focus-grid">
      <div className="focus-card">
        <span className="focus-icon">💻</span>
        <h4>Web Development</h4>
        <p>Building responsive, minimalist interfaces with React, HTML, and CSS.</p>
      </div>
      <div className="focus-card">
        <span className="focus-icon">⚙️</span>
        <h4>Problem Solving</h4>
        <p>Writing structured code in Python, Java, and C++ with SQL backends.</p>
      </div>
      <div className="focus-card">
        <span className="focus-icon">🛡️</span>
        <h4>Practical Tech</h4>
        <p>Exploring security, smart monitoring, and user-focused app design.</p>
      </div>
    </div>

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
    <p className="section-intro">
      Technologies, languages, and design tools I use to build and ship projects.
    </p>

    <div className="skills-categories">
      {SKILL_GROUPS.map((group) => (
        <div key={group.category} className="skill-group">
          <h3 className="skill-group-title">{group.category}</h3>
          <div className="skills-grid">
            {group.items.map((skill) => (
              <div key={skill.name} className="skill-card">
                <div className="skill-icon-wrap">
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    className={`skill-icon ${skill.name === "GitHub" ? "invert-on-dark" : ""}`}
                  />
                </div>
                <div className="skill-info">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-level">{skill.level}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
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
    <p className="section-intro">
      A selection of practical projects I've built while exploring software
      development, data, and security. Click any project to view full details.
    </p>

    <div className="projects-grid">
      {PROJECTS.map((project) => (
        <article
          key={project.title}
          className="project-card"
          onClick={() => setSelectedProject(project)}
        >
          <div className="project-image-wrap">
            <img
              src={project.image}
              alt={project.title}
              className="project-image"
            />
          </div>

          <div className="project-body">
            <h3>{project.title}</h3>
            <p>{project.shortDesc}</p>

            <div className="tech-tags">
              {project.tech.map((item) => (
                <span key={item} className="tech-pill">
                  {item}
                </span>
              ))}
            </div>

            <div className="project-links">
              <button
                type="button"
                className="link-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedProject(project);
                }}
              >
                Read More →
              </button>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>

    {/* Interactive Details Modal */}
    {selectedProject && (
      <div
        className="modal-backdrop"
        onClick={() => setSelectedProject(null)}
      >
        <div
          className="modal-content"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            className="modal-close"
            onClick={() => setSelectedProject(null)}
            aria-label="Close modal"
          >
            ✕
          </button>
          <img
            src={selectedProject.image}
            alt={selectedProject.title}
            className="modal-image"
          />
          <div className="modal-body">
            <h3>{selectedProject.title}</h3>
            <p className="modal-desc">{selectedProject.fullDesc}</p>

            <h4>Key Highlights</h4>
            <ul className="modal-features">
              {selectedProject.features.map((feat) => (
                <li key={feat}>{feat}</li>
              ))}
            </ul>

            <div className="tech-tags">
              {selectedProject.tech.map((item) => (
                <span key={item} className="tech-pill">
                  {item}
                </span>
              ))}
            </div>

            <div className="modal-actions">
              <a
                href={selectedProject.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                View on GitHub ↗
              </a>
              <button
                className="btn btn-outline"
                onClick={() => setSelectedProject(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    )}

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
    <p className="section-intro">
      Have a project idea, collaboration, or internship opportunity? Drop a
      message or reach out directly.
    </p>

    <div className="contact-layout">
      {/* Left: Contact Info Cards */}
      <div className="contact-info">
        <div className="availability-badge">
          <span className="status-dot" />
          Open for Internships &amp; Collaborations
        </div>

        <div className="contact-card">
          <div className="contact-card-left">
            <span className="contact-icon">✉️</span>
            <div>
              <h4>Email</h4>
              <a href="mailto:sunilsiva958539@gmail.com">
                sunilsiva958539@gmail.com
              </a>
            </div>
          </div>
          <button
            type="button"
            className="copy-btn"
            onClick={copyEmail}
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>

        <a
          href="https://github.com/sunilbalaji"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-card contact-card-link"
        >
          <div className="contact-card-left">
            <span className="contact-icon">💻</span>
            <div>
              <h4>GitHub</h4>
              <span>github.com/sunilbalaji</span>
            </div>
          </div>
          <span className="card-arrow">↗</span>
        </a>

        <div className="contact-card">
          <div className="contact-card-left">
            <span className="contact-icon">📍</span>
            <div>
              <h4>Location</h4>
              <span>Tamil Nadu, India</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Message Form Card */}
      <form className="contact-form-card" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="contact-name">Your Name</label>
          <input
            id="contact-name"
            type="text"
            placeholder="e.g. Arun Kumar"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="contact-email">Your Email</label>
          <input
            id="contact-email"
            type="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            rows="4"
            placeholder="Tell me about your project or opportunity..."
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            required
          />
        </div>

        <button type="submit" className="btn btn-primary btn-full">
          Send Message →
        </button>

        {formStatus && <p className="form-status">{formStatus}</p>}
      </form>
    </div>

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
        © 2026 SUNIL B. Built with React &amp; Vite.
      </footer>
    </div>
  );
}