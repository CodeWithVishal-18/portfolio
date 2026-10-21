import { memo } from "react";
import ProjectCard from "./ProjectCard";
import "./Project.css";
import projects from "../../data/projects";

let Projects = memo(() => {
    return (
        <section className="projects-section container" id="projects">
            <title>Projects | Vishal Shukla</title>
            <h2 className="projects-title">My <span>Projects</span></h2>
            <p className="projects-subtitle">A selection of projects I've built while learning modern technologies.</p>
            <div className="row">
                {projects.map((project) => (
                    <div className="col-lg-4 col-md-6 mb-4" key={project.title}>
                        <ProjectCard {...project} />
                    </div>
                ))}
            </div>
        </section>
    )
})

export default Projects;