import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const MUSIC_NOTES = ["🎵", "🎶", "🎸", "🎹", "🥁", "🎤", "🎧", "🎼"];
const TITLES = [
  "Best Music Blogs",
  "Grow Your Fanbase",
  "Distribute Your Music",
  "Monetize Your Art",
];

function Banner() {
  const navigate = useNavigate();
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect
  useEffect(() => {
    const current = TITLES[titleIndex];
    let timeout;

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 40);
    } else if (isDeleting && displayed.length === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % TITLES.length);
      }, 0);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, titleIndex]);

  return (
    <div
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=1600&auto=format&fit=crop&q=80)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, rgba(0,0,0,0.88) 0%, rgba(10,10,10,0.75) 60%, rgba(245,158,11,0.07) 100%)" }}
      />

      {/* Floating music notes */}
      {MUSIC_NOTES.map((note, i) => (
        <span
          key={i}
          className={`absolute text-2xl select-none pointer-events-none opacity-20 ${i % 3 === 0 ? "animate-float" : i % 3 === 1 ? "animate-float-delayed" : "animate-float-slow"
            }`}
          style={{
            left: `${8 + i * 11}%`,
            top: `${15 + (i % 4) * 18}%`,
            fontSize: `${1.2 + (i % 3) * 0.4}rem`,
            animationDelay: `${i * 0.5}s`,
          }}
        >
          {note}
        </span>
      ))}

      {/* Amber glow blob */}
      <div
        className="absolute rounded-full blur-3xl pointer-events-none opacity-10"
        style={{
          width: "500px", height: "500px",
          background: "radial-gradient(circle, #f59e0b 0%, transparent 70%)",
          top: "20%", right: "10%",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-6 animate-fadeInUp"
          style={{ background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.3)", color: "#f59e0b" }}>
          🎵 Digital Bros Distribution
        </div>

        {/* Typewriter headline */}
        <h1
          className="text-5xl md:text-7xl font-bold text-white mb-4 leading-tight animate-fadeInUp delay-200"
          style={{ fontFamily: "'Fredoka', sans-serif", textShadow: "0 4px 30px rgba(0,0,0,0.5)" }}
        >
          {displayed}
          <span
            className="inline-block w-1 ml-1 bg-amber-400 align-middle"
            style={{ height: "0.8em", animation: "blink 1s step-end infinite" }}
          />
        </h1>

        {/* Subtitle */}
        <p
          className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed animate-fadeInUp delay-400"
        >
          Your ultimate guide to music distribution, marketing strategies,
          and industry insights for independent artists.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeInUp delay-600">
          <button
            onClick={() => navigate("/blogs")}
            className="px-8 py-4 rounded-full font-semibold text-black text-base amber-gradient-btn"
          >
            🎸 Explore Blogs
          </button>
          <button
            onClick={() => navigate("/subscribe")}
            className="px-8 py-4 rounded-full font-semibold text-white text-base transition-all duration-300"
            style={{
              border: "2px solid rgba(245,158,11,0.5)",
              background: "rgba(245,158,11,0.08)",
              backdropFilter: "blur(8px)",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = "rgba(245,158,11,0.2)";
              e.currentTarget.style.borderColor = "rgba(245,158,11,0.8)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = "rgba(245,158,11,0.08)";
              e.currentTarget.style.borderColor = "rgba(245,158,11,0.5)";
              e.currentTarget.style.transform = "none";
            }}
          >
            ✉️ Subscribe Now
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 flex flex-col items-center gap-2 animate-float opacity-60">
          <span className="text-xs text-gray-400 uppercase tracking-widest">Scroll Down</span>
          <div className="w-px h-10 bg-gradient-to from-amber-400 to-transparent" />
        </div>
      </div>
    </div>
  );
}

export default Banner;