import { Link, useLocation } from "react-router-dom";
import React, { useState, useEffect } from "react";
import Logo from "../src/assets/Logo.png";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/blogs", label: "Blogs" },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled
          ? "rgba(10,10,10,0.97)"
          : "rgba(10,10,10,0.3)",
        backdropFilter: "blur(12px)",
        borderBottom: scrolled ? "1px solid rgba(245,158,11,0.2)" : "none",
        boxShadow: scrolled ? "0 4px 30px rgba(0,0,0,0.5)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group" onClick={() => setMenuOpen(false)}>
          <img src={Logo} alt="Logo" className="h-10 w-auto transition-transform duration-300 group-hover:scale-110" />
          <span
            className="text-lg font-bold transition-colors duration-300"
            style={{ color: "#f59e0b", fontFamily: "'Fredoka', sans-serif", letterSpacing: "0.5px" }}
          >
            Digital Bros
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="relative text-sm font-medium transition-colors duration-300"
              style={{ color: isActive(link.to) ? "#f59e0b" : "#d1d5db" }}
            >
              {link.label}
              {isActive(link.to) && (
                <span
                  className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full"
                  style={{ background: "#f59e0b" }}
                />
              )}
              <span
                className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full scale-x-0 origin-left transition-transform duration-300 hover:scale-x-100"
                style={{ background: "#f59e0b" }}
              />
            </Link>
          ))}
        </div>

        {/* Subscribe Button + Hamburger */}
        <div className="flex items-center gap-4">
          <Link
            to="/subscribe"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold text-black transition-all duration-300 amber-gradient-btn animate-pulse-glow"
          >
            🎵 Subscribe
          </Link>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className="block w-6 h-0.5 bg-amber-400 transition-all duration-300"
              style={{ transform: menuOpen ? "rotate(45deg) translateY(8px)" : "none" }}
            />
            <span
              className="block w-6 h-0.5 bg-amber-400 transition-all duration-300"
              style={{ opacity: menuOpen ? 0 : 1 }}
            />
            <span
              className="block w-6 h-0.5 bg-amber-400 transition-all duration-300"
              style={{ transform: menuOpen ? "rotate(-45deg) translateY(-8px)" : "none" }}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="md:hidden px-6 pb-6 pt-2 flex flex-col gap-4 animate-fadeIn"
          style={{ background: "rgba(10,10,10,0.98)", borderTop: "1px solid rgba(245,158,11,0.15)" }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className="text-base font-medium py-2 border-b transition-colors duration-300"
              style={{
                color: isActive(link.to) ? "#f59e0b" : "#d1d5db",
                borderColor: "rgba(245,158,11,0.1)"
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/subscribe"
            onClick={() => setMenuOpen(false)}
            className="text-center px-5 py-2.5 rounded-full text-sm font-semibold text-black amber-gradient-btn"
          >
            🎵 Subscribe Now
          </Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;