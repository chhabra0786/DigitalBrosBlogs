import React from "react";
import { Link } from "react-router-dom";

/* ── Update these with YOUR real profile URLs ─────────────────── */
const INSTAGRAM_URL = "https://www.instagram.com/YOUR_INSTAGRAM_ID";
const LINKEDIN_URL = "https://www.linkedin.com/in/YOUR_LINKEDIN_ID";

/* ── SVG icon paths ───────────────────────────────────────────── */
const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="#f59e0b">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="#f59e0b">
    <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" />
  </svg>
);

const socialLinks = [
  { label: "Instagram", url: INSTAGRAM_URL, Icon: InstagramIcon },
  { label: "LinkedIn", url: LINKEDIN_URL, Icon: LinkedInIcon },
];

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Blogs", to: "/blogs" },
  { label: "Subscribe", to: "/subscribe" },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0d0d0d 0%, #060606 100%)",
        borderTop: "1px solid rgba(245,158,11,0.15)",
      }}
    >
      {/* Ambient glow */}
      <div
        className="absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-40 rounded-full blur-3xl pointer-events-none"
        style={{ background: "rgba(245,158,11,0.05)" }}
      />

      {/* ── Main Content ── */}
      <div
        className="relative z-10 max-w-4xl mx-auto px-8 pt-14 pb-10 flex flex-col items-center gap-8 text-center"
      >
        {/* Brand */}
        <div>
          <p
            className="text-3xl font-bold mb-2"
            style={{ fontFamily: "'Fredoka', sans-serif", color: "#f59e0b" }}
          >
            Digital Bros
          </p>
          <p className="text-gray-500 text-sm max-w-sm mx-auto leading-relaxed">
            Music blogs, distribution tips &amp; artist insights — all in one place.
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex gap-4">
          {socialLinks.map(({ label, url, Icon }) => (
            <a
              key={label}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = "rgba(245,158,11,0.18)";
                e.currentTarget.style.borderColor = "rgba(245,158,11,0.5)";
                e.currentTarget.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                e.currentTarget.style.transform = "none";
              }}
            >
              {Icon && <Icon />}
            </a>
          ))}
        </div>

        {/* Quick Nav */}
        <nav className="flex gap-6">
          {navLinks.map(({ label, to }) => (
            <Link
              key={label}
              to={to}
              className="text-gray-500 text-sm transition-colors duration-300 hover:text-amber-400"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>

      {/* ── Bottom Bar ── */}
      <div
        className="relative z-10 border-t px-8 py-5 text-center"
        style={{ borderColor: "rgba(245,158,11,0.1)" }}
      >
        <p className="text-gray-600 text-xs">
          © {year} Digital Bros Distribution. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;