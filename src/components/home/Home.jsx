import React, { memo } from "react";
import "./Home.css";
import { Typewriter } from "react-simple-typewriter";
import { Link } from "react-router-dom";
import Reveal from "../common/Reveal";
import CountUp from "../common/CountUp";
import ProjectCard from "../projects/ProjectCard";
import projects from "../../data/projects";
import { technologies, highlights } from "../../data/about";

const prefersReducedMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

const socials = [
  { href: "https://github.com/CodeWithVishal-18", icon: "bi-github", label: "GitHub profile" },
  { href: "https://www.linkedin.com/in/vishal-shukla-1818vk", icon: "bi-linkedin", label: "LinkedIn profile" },
  { href: "mailto:vishal.shuklaji45@gmail.com", icon: "bi-envelope-fill", label: "Send me an email" },
];

let Home = memo(() => {
  return (
    <>
      <title>Vishal Shukla | Full Stack Developer</title>

      {/* ---------- Hero ---------- */}
      <section className="home-section" id="home">
        <div className="home-inner">

          <div className="home-text">
            <div className="status-badge">
              <span className="status-dot" aria-hidden="true"></span>
              Available for full-time roles &amp; freelance
            </div>

            <p className="home-greeting">
              Hi there!{" "}
              <span className="wave" aria-hidden="true">👋🏻</span>
            </p>

            <h1 className="home-name">
              I'm <span className="gradient-text">Vishal Shukla</span>
            </h1>

            <div className="home-role">
              <span className="role-prefix" aria-hidden="true">&gt;_</span>
              {prefersReducedMotion ? "Full Stack Developer" : <Typewriter
                words={[
                  "Full Stack Developer",
                  "React Developer",
                  "Problem Solver",
                  "Full Stack Development Instructor",
                  "Freelancer"
                ]} loop={0} cursor cursorStyle="|" typeSpeed={80} deleteSpeed={50} delaySpeed={1500} />}
            </div>

            <p className="home-tagline">
              I build fast, responsive web apps with <strong>React</strong>, <strong>Next.js</strong>,{" "}
              <strong>Java</strong> and <strong>Spring Boot</strong>, from pixel-perfect interfaces
              to the APIs behind them.
            </p>

            <div className="home-buttons">
              <Link to="/projects" className="cta-btn primary">
                View Projects <i className="bi bi-arrow-right" aria-hidden="true"></i>
              </Link>
              <a href="/Vishal_Shukla_Resume.pdf" className="cta-btn ghost" download="Vishal_Shukla_Resume.pdf">
                <i className="bi bi-download" aria-hidden="true"></i> Download Resume
              </a>
            </div>

            <div className="home-socials">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  {...(s.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  <i className={`bi ${s.icon}`} aria-hidden="true"></i>
                </a>
              ))}
            </div>
          </div>

          <div className="hero-bg-section">
            <div className="hero-glow" aria-hidden="true"></div>
            <img src="hero-bg.svg" alt="Illustration of the technologies I work with" />
          </div>
        </div>

        <a href="#stats" className="scroll-indicator" aria-label="Scroll down">
          <span className="mouse"><span className="wheel"></span></span>
        </a>
      </section>

      {/* ---------- Stats ---------- */}
      <section className="home-block stats-strip" id="stats">
        {highlights.map((item, i) => (
          <Reveal className="stat" key={item.label} delay={i * 100}>
            <div className="stat-value gradient-text"><CountUp value={item.value} /></div>
            <div className="stat-label">{item.label}</div>
          </Reveal>
        ))}
      </section>

      {/* ---------- Featured projects ---------- */}
      <section className="home-block">
        <Reveal className="block-heading">
          <span className="section-eyebrow">Featured work</span>
          <h2>Things I've <span className="gradient-text">built</span></h2>
          <p>A few projects I'm proud of. Each one is live, so try them out.</p>
        </Reveal>

        <div className="row g-4">
          {featuredProjects.map((project, i) => (
            <Reveal className="col-lg-4 col-md-6" key={project.title} delay={i * 120}>
              <ProjectCard {...project} />
            </Reveal>
          ))}
        </div>

        <Reveal className="text-center mt-5">
          <Link to="/projects" className="cta-btn ghost">
            See all projects <i className="bi bi-arrow-right" aria-hidden="true"></i>
          </Link>
        </Reveal>
      </section>

      {/* ---------- Tech marquee ---------- */}
      <section className="home-block">
        <Reveal className="block-heading">
          <span className="section-eyebrow">Toolbox</span>
          <h2>Tech I <span className="gradient-text">work with</span></h2>
        </Reveal>

        <div className="marquee" aria-label="Technologies I use">
          <div className="marquee-track">
            {[...technologies, ...technologies].map((tech, i) => (
              <div className="marquee-item" key={`${tech.name}-${i}`} aria-hidden={i >= technologies.length}>
                <i className={tech.icon} aria-hidden="true"></i>
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Call to action ---------- */}
      <section className="home-block">
        <Reveal className="cta-card">
          <span className="section-eyebrow">What's next?</span>
          <h2>Let's build something <span className="gradient-text">great together</span></h2>
          <p>
            I'm open to full-time roles, internships and freelance projects.
            Whether you have a role to fill or an idea to ship, my inbox is open.
          </p>
          <div className="home-buttons justify-content-center">
            <a href="mailto:vishal.shuklaji45@gmail.com" className="cta-btn primary">
              <i className="bi bi-envelope-fill" aria-hidden="true"></i> Say hello
            </a>
            <a href="https://www.linkedin.com/in/vishal-shukla-1818vk" target="_blank" rel="noreferrer" className="cta-btn ghost">
              <i className="bi bi-linkedin" aria-hidden="true"></i> Connect on LinkedIn
            </a>
          </div>
        </Reveal>
      </section>
    </>
  )
})

export default Home;
