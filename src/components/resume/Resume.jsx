import React, { memo } from "react";
import "./Resume.css";

const RESUME_URL = "/Vishal_Shukla_Resume.pdf";

let Resume = memo(() => {
  return (
    <section className="resume-section container" id="resume">
        <title>Resume | Vishal Shukla</title>

      <span className="section-eyebrow">Experience &amp; education</span>
      <h1 className="resume-title">My <span className="gradient-text">Resume</span></h1>

      <p className="resume-subtitle">You can preview my resume below or download it.</p>
      <div className="resume-download">
        <a href={RESUME_URL} download="Vishal_Shukla_Resume.pdf" className="download-btn"><i className="bi bi-download"></i>Download Resume</a>
        <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="download-btn view-btn"><i className="bi bi-box-arrow-up-right"></i>Open Resume</a>
      </div>
      <div className="resume-preview">
        <iframe src={`${RESUME_URL}#toolbar=0&navpanes=0&scrollbar=0`} title="Resume" loading="lazy" ></iframe>
      </div>

    </section>
  )
})

export default Resume;
