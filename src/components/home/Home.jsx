import React, { memo } from "react";
import "./Home.css";
import { Typewriter } from "react-simple-typewriter";
import { Link } from "react-router-dom";

const prefersReducedMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let Home = memo(() => {
  return (
    <section className="home-section" id="home">
        <title>Vishal Shukla | Full Stack Developer</title>
      <div className="home-inner">

        <div className="home-text">
          <p className="home-greeting">
            Hi There!{" "}
            <span aria-hidden="true" style={{   display: "inline-block",   animation: "waveHand 2.5s ease-in-out infinite" }} > 👋🏻 </span>
          </p>

          <h1 className="home-name">I'M <span className="name-highlight">VISHAL SHUKLA</span></h1>
          <div className="home-role">
            {prefersReducedMotion ? "Full Stack Developer" : <Typewriter
              words={[
                "Full Stack Developer",
                "React Developer",
                "Problem Solver",
                "Full Stack Development Instructor",
                "Freelancer"
              ]} loop={0} cursor cursorStyle="|" typeSpeed={80} deleteSpeed={50} delaySpeed={1500}/>}
          </div>

          <p className="home-tagline">Passionate about building modern web applications,
                    solving real-world problems and continuously improving
                    as a Full Stack Developer.</p>
          <div className="home-buttons">
            <Link to={"/projects"} className="btn primary">View Projects</Link>
            <a href="/Vishal_Shukla_Resume.pdf" className="btn secondary" download="Vishal_Shukla_Resume.pdf">Download Resume</a>
          </div>

          <div className="home-socials">
            <a href="https://github.com/CodeWithVishal-18" target="_blank" rel="noreferrer" aria-label="GitHub profile"><i className="bi bi-github" aria-hidden="true"></i></a>
            <a href="https://www.linkedin.com/in/vishal-shukla-1818vk" target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><i className="bi bi-linkedin" aria-hidden="true"></i></a>
            <a href="mailto:vishal.shuklaji45@gmail.com" aria-label="Send me an email"><i className="bi bi-envelope-fill" aria-hidden="true"></i></a>
          </div>
        </div>
        <div className="hero-bg-section">
          <img src="hero-bg.svg" alt="Hero Illustration" />
        </div>
      </div>
    </section>
  )
})

export default Home;