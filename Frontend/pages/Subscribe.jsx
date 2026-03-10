import React, { useState } from "react";

function Subscribe() {
  const [form, setForm] = useState({ name: "", email: "" });
  const [status, setStatus] = useState(null); // "success" | "error" | "duplicate" | null
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch("http://localhost:5000/api/subscribers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (res.status === 201) {
        setStatus("success");
        setForm({ name: "", email: "" });
      } else if (res.status === 409) {
        setStatus("duplicate");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 pt-24 pb-16"
      style={{
        background: "radial-gradient(ellipse at 60% 30%, rgba(245,158,11,0.08) 0%, #0a0a0a 60%)",
      }}
    >
      <div className="w-full max-w-md animate-fadeInUp">

        {/* Card */}
        <div
          className="rounded-3xl p-10 relative overflow-hidden"
          style={{
            background: "rgba(17,17,17,0.95)",
            border: "1px solid rgba(245,158,11,0.15)",
            boxShadow: "0 30px 80px rgba(0,0,0,0.5), 0 0 40px rgba(245,158,11,0.05)",
          }}
        >
          {/* Decorative glow top-right */}
          <div
            className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl pointer-events-none"
            style={{ background: "rgba(245,158,11,0.12)" }}
          />

          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl animate-float"
              style={{ background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.3)" }}
            >
              🎵
            </div>
          </div>

          {/* Title */}
          <h1
            className="text-3xl font-bold text-white text-center mb-2"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            Stay in the Loop
          </h1>
          <p className="text-gray-400 text-center text-sm mb-8">
            Get the latest music distribution blogs delivered straight to your inbox. No spam, ever.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">👤</span>
              <input
                type="text"
                name="name"
                placeholder="Your name (optional)"
                value={form.name}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3.5 rounded-xl text-sm text-white outline-none transition-all duration-300"
                style={{
                  background: "#1a1a1a",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
                onFocus={e => e.target.style.borderColor = "rgba(245,158,11,0.5)"}
                onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
              />
            </div>

            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">✉️</span>
              <input
                type="email"
                name="email"
                placeholder="Your email address"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full pl-11 pr-4 py-3.5 rounded-xl text-sm text-white outline-none transition-all duration-300"
                style={{
                  background: "#1a1a1a",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
                onFocus={e => e.target.style.borderColor = "rgba(245,158,11,0.5)"}
                onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl font-semibold text-black text-sm amber-gradient-btn mt-2 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  Subscribing…
                </>
              ) : (
                "🎵 Subscribe Now"
              )}
            </button>
          </form>

          {/* Status Messages */}
          {status === "success" && (
            <div
              className="mt-5 px-4 py-3.5 rounded-xl text-sm font-medium flex items-center gap-2 animate-fadeInUp"
              style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)", color: "#4ade80" }}
            >
              ✅ You're subscribed! Welcome to the Digital Bros family 🎶
            </div>
          )}

          {status === "duplicate" && (
            <div
              className="mt-5 px-4 py-3.5 rounded-xl text-sm font-medium flex items-center gap-2 animate-fadeInUp"
              style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.3)", color: "#f59e0b" }}
            >
              ⚠️ This email is already subscribed!
            </div>
          )}

          {status === "error" && (
            <div
              className="mt-5 px-4 py-3.5 rounded-xl text-sm font-medium flex items-center gap-2 animate-fadeInUp"
              style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", color: "#f87171" }}
            >
              ❌ Something went wrong. Please try again.
            </div>
          )}

          {/* Disclaimer */}
          <p className="text-gray-600 text-xs text-center mt-6">
            🔒 We respect your privacy. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Subscribe;