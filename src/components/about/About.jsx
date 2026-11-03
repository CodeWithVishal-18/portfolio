import React, { memo } from "react";
import ProfileCard from "../../component/ProfileCard";
import "./About.css";
import { technologies, highlights } from "../../data/about";
import Reveal from "../common/Reveal";
import CountUp from "../common/CountUp";

const About = memo(() => {
    return (
        <section className="about-section container" id="about">
            <title>About | Vishal Shukla</title>
            <div className="section-heading text-center">
                <span className="section-eyebrow">Get to know me</span>
                <h1 className="about-title">About <span className="gradient-text">Me</span></h1>
            </div>

            <div className="row align-items-center gy-5">
                <div className="col-lg-4">
                    <div className="profile-wrapper">
                        <ProfileCard
                            name="Vishal Shukla"
                            title="Frontend Developer"
                            handle="vishalshukla"
                            status="Available for Work"
                            contactText="Contact Me"
                            avatarUrl="/profile.jpg"
                            showUserInfo={false}
                            enableTilt={true}
                            enableMobileTilt={false}
                            behindGlowColor="rgba(125,190,255,.25)"
                            behindGlowEnabled
                            innerGradient="linear-gradient(145deg,#60496e8c 0%,#71C4FF44 100%)"
                        />
                    </div>
                </div>

                <div className="col-lg-8">
                    <div className="about-content">
                        <p>
                            I'm a passionate <span className="highlight " style={{ letterSpacing: "2px" }}><strong>Full Stack Developer </strong></span>
                            who enjoys transforming ideas into modern,
                            responsive and user-friendly web applications.
                            I love creating clean interfaces while building
                            scalable backend systems that provide great user
                            experiences.
                        </p>
                        <p>
                            My primary stack includes
                            <span className="highlight"> React.js</span>,
                            <span className="highlight"> Next.js</span>,
                            <span className="highlight"> Java</span>,
                            <span className="highlight"> Spring Boot</span>,
                            <span className="highlight"> MySQL</span> and
                            modern frontend technologies.
                        </p>
                        <p>
                            Beyond coding, I'm continuously improving my
                            Data Structures & Algorithms skills, exploring
                            new technologies and building projects that
                            solve practical problems.
                        </p>
                        <div className="info-grid">
                            <div className="info-card">
                                <i className="bi bi-geo-alt"></i>
                                <div>
                                    <span>Location</span>
                                    <h6>Mumbai, Maharashtra</h6>
                                </div>
                            </div>

                            <div className="info-card">
                                <i className="bi bi-briefcase"></i>
                                <div>
                                    <span>Status</span>
                                    <h6>Open To Work</h6>
                                </div>
                            </div>

                            <div className="info-card">
                                <i className="bi bi-mortarboard"></i>
                                <div>
                                    <span>Education</span>
                                    <h6>Graduation in BSc IT</h6>
                                </div>
                            </div>

                            <div className="info-card">
                                <i className="bi bi-lightning-charge"></i>
                                <div>
                                    <span>Specialization</span>
                                    <h6>Full Stack Development</h6>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="tech-section">
                <div className="text-center mb-5">
                    <span className="section-eyebrow">Toolbox</span>
                    <h2>My <span className="gradient-text">Tech Stack</span></h2>
                    <p>Technologies I use to build modern applications.</p>
                </div>

                <div className="tech-grid">
                    {technologies.map((tech, i) => (
                        <Reveal className="tech-card" key={tech.name} delay={i * 40}>
                            <i className={tech.icon} aria-hidden="true"></i>
                            <span>{tech.name}</span>
                        </Reveal>
                    ))}
                </div>
            </div>

            <div className="achievement-section">
                <div className="text-center mb-5">
                    <span className="section-eyebrow">By the numbers</span>
                    <h2>Professional <span className="gradient-text">Highlights</span></h2>
                </div>

                <div className="row g-4">
                    {highlights.map((item, i) => (
                        <Reveal className="col-md-3 col-6" key={item.label} delay={i * 100}>
                            <div className="achievement-card">
                                <h2><CountUp value={item.value} /></h2>
                                <p>{item.label}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    )
})

export default About;