import { Link } from "react-router-dom"

const socials = [
    { href: "https://github.com/CodeWithVishal-18", icon: "bi-github", label: "GitHub" },
    { href: "https://www.linkedin.com/in/vishal-shukla-1818vk", icon: "bi-linkedin", label: "LinkedIn" },
    { href: "mailto:vishal.shuklaji45@gmail.com", icon: "bi-envelope-fill", label: "Email" },
]

export default function Footer() {
    const year = new Date().getFullYear()

    return (
        <footer className="site-footer">
            <div className="container">
                <div className="footer-top">
                    <div className="footer-brand">
                        <Link to="/" className="brand-logo text-decoration-none">
                            <span className="brand-bracket">&lt;</span>VS<span className="brand-bracket"> /&gt;</span>
                        </Link>
                        <p>Full Stack Developer building fast, modern web apps. Based in Mumbai, open to work.</p>
                    </div>

                    <nav className="footer-links" aria-label="Footer">
                        <Link to="/">Home</Link>
                        <Link to="/about">About</Link>
                        <Link to="/projects">Projects</Link>
                        <Link to="/resume">Resume</Link>
                    </nav>

                    <div className="footer-socials">
                        {socials.map((s) => (
                            <a
                                key={s.label}
                                href={s.href}
                                aria-label={s.label}
                                {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                            >
                                <i className={`bi ${s.icon}`} aria-hidden="true"></i>
                            </a>
                        ))}
                    </div>
                </div>

                <div className="footer-bottom">
                    <span>© {year} Vishal Shukla. All rights reserved.</span>
                    <span>
                        Built with <i className="bi bi-heart-fill text-danger" aria-label="love" role="img"></i> by Vishal Shukla
                    </span>
                    <a href="#top" className="back-to-top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0 }) }}>
                        Back to top <i className="bi bi-arrow-up" aria-hidden="true"></i>
                    </a>
                </div>
            </div>
        </footer>
    )
}
