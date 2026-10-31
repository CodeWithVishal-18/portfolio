import { memo, useMemo, useState } from "react";
import ProjectCard from "./ProjectCard";
import Reveal from "../common/Reveal";
import "./Project.css";
import projects from "../../data/projects";

const filters = [
    { label: "All", test: () => true },
    { label: "React", test: (p) => p.tech.includes("React") },
    { label: "JavaScript", test: (p) => p.tech.includes("JavaScript") },
    { label: "HTML & CSS", test: (p) => p.tech.includes("HTML") },
];

let Projects = memo(() => {
    const [active, setActive] = useState("All");

    const visible = useMemo(() => {
        const filter = filters.find((f) => f.label === active);
        return projects.filter(filter.test);
    }, [active]);

    return (
        <section className="projects-section container" id="projects">
            <title>Projects | Vishal Shukla</title>
            <Reveal>
                <span className="section-eyebrow">Portfolio</span>
                <h1 className="projects-title">My <span className="gradient-text">Projects</span></h1>
                <p className="projects-subtitle">Live, deployed projects. Open a demo or dig into the code.</p>
            </Reveal>

            <div className="project-filters" role="group" aria-label="Filter projects">
                {filters.map((f) => {
                    const count = projects.filter(f.test).length;
                    return (
                        <button
                            key={f.label}
                            type="button"
                            className={`filter-chip ${active === f.label ? "active" : ""}`}
                            aria-pressed={active === f.label}
                            onClick={() => setActive(f.label)}
                        >
                            {f.label} <span className="filter-count">{count}</span>
                        </button>
                    );
                })}
            </div>

            <div className="row g-4">
                {visible.map((project, i) => (
                    <Reveal className="col-lg-4 col-md-6" key={project.title} delay={(i % 3) * 100}>
                        <ProjectCard {...project} />
                    </Reveal>
                ))}
            </div>
        </section>
    )
})

export default Projects;
