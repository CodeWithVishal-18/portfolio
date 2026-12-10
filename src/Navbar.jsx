import React, { useEffect, useState } from "react"
import { Link, NavLink } from "react-router-dom"
import "./App.css"

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/resume", label: "Resume" },
]

export default function Navbar() {

  let [scrolled, setScrolled] = useState(false)
  let [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    let handleScroll = () => setScrolled(window.scrollY > 50)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  let closeNavbar = () => setMenuOpen(false)

  let navLinkStyle = ({ isActive }) =>
    "nav-link nav-hover " + (isActive ? "active-link" : "")

  return (
    <nav
      data-bs-theme="dark"
      className={`navbar navbar-expand-lg fixed-top transition-navbar ${scrolled || menuOpen ? "navbar-glass navbar-shrink" : "navbar-transparent navbar-normal"
        }`}>
      <div className="container">

        <Link className="navbar-brand brand-logo" to="/" onClick={closeNavbar} aria-label="Vishal Shukla, home">
          <span className="brand-bracket">&lt;</span>VS<span className="brand-bracket"> /&gt;</span>
        </Link>

        <button className="navbar-toggler" type="button" onClick={() => setMenuOpen(open => !open)} aria-controls="navbarNav" aria-expanded={menuOpen} aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`} id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-4">
            {links.map(link => (
              <li className="nav-item" key={link.to}>
                <NavLink to={link.to} end className={navLinkStyle} onClick={closeNavbar}>
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li className="nav-item">
              <a href="mailto:vishal.shuklaji45@gmail.com" className="hire-btn" onClick={closeNavbar}>
                <i className="bi bi-send-fill" aria-hidden="true"></i> Hire Me
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
