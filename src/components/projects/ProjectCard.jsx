import React, { memo } from "react";
import "./Project.css";

let ProjectCard = memo(({ title, description, image, github, demo, tech, featured }) => {
    return (
        <article className="project-card">
            <div className="project-image-wrapper">
                <img src={image} alt={`Screenshot of ${title}`} loading="lazy" />
                {featured && <span className="featured-badge"><i className="bi bi-star-fill" aria-hidden="true"></i> Featured</span>}
            </div>
            <div className="project-content">
                <h3 className="project-title">{title}</h3>
                <p className="project-desc">{description}</p>

                <ul className="tech-stack" aria-label="Tech used">
                    {tech.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
                <div className="project-buttons">
                    <a href={demo} target="_blank" rel="noreferrer" className="project-btn demo" aria-label={`${title} live demo`}>
                        <i className="bi bi-box-arrow-up-right" aria-hidden="true"></i> Live Demo
                    </a>
                    <a href={github} target="_blank" rel="noreferrer" className="project-btn code" aria-label={`${title} source code on GitHub`}>
                        <i className="bi bi-github" aria-hidden="true"></i> Code
                    </a>
                </div>
            </div>
        </article>
    )
})

export default ProjectCard;
