
import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary py-3">
      <div className="container">

        {/* Brand */}
        <a className="navbar-brand fw-bold fs-3" href="#">
          KARM<span className="text-warning">.</span>
          <span className="d-block text-white-50 small fw-normal"
            style={{ fontSize: "10px", letterSpacing: "2px" }}>
            SET IT ONCE. GET TO WORK.
          </span>
        </a>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation */}
        <div className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`}>
          <ul className="navbar-nav mx-auto gap-lg-3">
            <li className="nav-item">
              <a className="nav-link text-white" href="#features"
                onClick={() => setMenuOpen(false)}>
                Features
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link text-white" href="#installation"
                onClick={() => setMenuOpen(false)}>
                Installation
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link text-white" href="#usage"
                onClick={() => setMenuOpen(false)}>
                Usage
              </a>
            </li>
          </ul>

          {/* GitHub Button */}
          <a
            href="https://github.com/psjdeveloper/karm"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-light fw-semibold px-4 rounded-pill mt-3 mt-lg-0"
          >
            GitHub ↗
          </a>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
