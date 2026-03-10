import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

/* ─────────────────────────────────────────────────────────────────
   ADMIN PASSWORD — change this to something strong before hosting
   ─────────────────────────────────────────────────────────────── */
const ADMIN_PASSWORD = "DigitalBros@2025";

/* max failed attempts before lockout */
const MAX_ATTEMPTS = 5;
const LOCKOUT_MS = 60_000; // 1 minute

function AdminLogin() {
    const navigate = useNavigate();
    const [password, setPassword] = useState("");
    const [showPass, setShowPass] = useState(false);
    const [error, setError] = useState("");
    const [attempts, setAttempts] = useState(0);
    const [lockedUntil, setLockedUntil] = useState(null);
    const [shaking, setShaking] = useState(false);

    const remainingSeconds = lockedUntil
        ? Math.ceil((lockedUntil - Date.now()) / 1000)
        : 0;

    const shake = () => {
        setShaking(true);
        setTimeout(() => setShaking(false), 500);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        /* ── Lockout check ── */
        if (lockedUntil && Date.now() < lockedUntil) {
            setError(`Too many attempts. Try again in ${Math.ceil((lockedUntil - Date.now()) / 1000)}s.`);
            shake();
            return;
        }

        if (password === ADMIN_PASSWORD) {
            /* Store auth token in sessionStorage (expires when tab closes) */
            sessionStorage.setItem("admin_auth", "authenticated");
            sessionStorage.setItem("admin_auth_ts", Date.now().toString());
            navigate("/admin");
        } else {
            const newAttempts = attempts + 1;
            setAttempts(newAttempts);
            shake();

            if (newAttempts >= MAX_ATTEMPTS) {
                const until = Date.now() + LOCKOUT_MS;
                setLockedUntil(until);
                setError(`Too many failed attempts. Locked for 60 seconds.`);
                setPassword("");

                /* Countdown refresh */
                const id = setInterval(() => {
                    if (Date.now() >= until) {
                        setLockedUntil(null);
                        setAttempts(0);
                        setError("");
                        clearInterval(id);
                    } else {
                        setError(`Too many attempts. Try again in ${Math.ceil((until - Date.now()) / 1000)}s.`);
                    }
                }, 1000);
            } else {
                setError(`Incorrect password. ${MAX_ATTEMPTS - newAttempts} attempt(s) remaining.`);
            }
        }
    };

    const isLocked = lockedUntil && Date.now() < lockedUntil;

    return (
        <div
            style={{
                minHeight: "100vh",
                background: "#0a0a0a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "1.5rem",
            }}
        >
            {/* Ambient glow */}
            <div
                style={{
                    position: "fixed",
                    top: "30%",
                    left: "50%",
                    transform: "translate(-50%,-50%)",
                    width: "500px",
                    height: "300px",
                    background: "radial-gradient(ellipse, rgba(245,158,11,0.08) 0%, transparent 70%)",
                    pointerEvents: "none",
                }}
            />

            {/* Card */}
            <div
                style={{
                    width: "100%",
                    maxWidth: "420px",
                    background: "#111111",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "1.5rem",
                    padding: "2.75rem 2.5rem",
                    animation: shaking ? "shake 0.5s ease" : "none",
                    position: "relative",
                    zIndex: 10,
                }}
            >
                {/* Logo / header */}
                <div style={{ textAlign: "center", marginBottom: "2rem" }}>
                    <div
                        style={{
                            width: 56,
                            height: 56,
                            borderRadius: "50%",
                            background: "linear-gradient(135deg, #f59e0b, #d97706)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "1.5rem",
                            margin: "0 auto 1rem",
                            boxShadow: "0 0 24px rgba(245,158,11,0.3)",
                        }}
                    >
                        🔐
                    </div>
                    <h1
                        style={{
                            color: "#f9fafb",
                            fontSize: "1.5rem",
                            fontWeight: 800,
                            fontFamily: "'Fredoka', sans-serif",
                            marginBottom: "0.35rem",
                        }}
                    >
                        Admin Access
                    </h1>
                    <p style={{ color: "#6b7280", fontSize: "0.82rem" }}>
                        Enter your password to manage blog content
                    </p>
                </div>

                {/* Divider */}
                <div
                    style={{
                        height: "1px",
                        background: "rgba(255,255,255,0.06)",
                        marginBottom: "2rem",
                    }}
                />

                {/* Form */}
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                    {/* Password field */}
                    <div>
                        <label
                            style={{
                                display: "block",
                                color: "#9ca3af",
                                fontSize: "0.78rem",
                                fontWeight: 700,
                                textTransform: "uppercase",
                                letterSpacing: "0.08em",
                                marginBottom: "0.5rem",
                            }}
                        >
                            Password
                        </label>
                        <div style={{ position: "relative" }}>
                            <input
                                type={showPass ? "text" : "password"}
                                value={password}
                                onChange={e => { setPassword(e.target.value); setError(""); }}
                                placeholder="Enter admin password…"
                                disabled={!!isLocked}
                                autoComplete="current-password"
                                style={{
                                    width: "100%",
                                    background: "#1a1a1a",
                                    border: `1px solid ${error ? "rgba(239,68,68,0.5)" : "rgba(255,255,255,0.1)"}`,
                                    borderRadius: "0.75rem",
                                    color: "#f9fafb",
                                    padding: "0.85rem 3rem 0.85rem 1rem",
                                    fontSize: "0.95rem",
                                    outline: "none",
                                    transition: "border-color 0.2s",
                                    boxSizing: "border-box",
                                    opacity: isLocked ? 0.5 : 1,
                                    cursor: isLocked ? "not-allowed" : "text",
                                }}
                                onFocus={e => { if (!isLocked) e.target.style.borderColor = "rgba(245,158,11,0.6)"; }}
                                onBlur={e => e.target.style.borderColor = error ? "rgba(239,68,68,0.5)" : "rgba(255,255,255,0.1)"}
                            />
                            {/* Show/hide toggle */}
                            <button
                                type="button"
                                onClick={() => setShowPass(v => !v)}
                                style={{
                                    position: "absolute",
                                    right: "0.9rem",
                                    top: "50%",
                                    transform: "translateY(-50%)",
                                    background: "none",
                                    border: "none",
                                    color: "#6b7280",
                                    cursor: "pointer",
                                    fontSize: "1rem",
                                    lineHeight: 1,
                                }}
                            >
                                {showPass ? "🙈" : "👁️"}
                            </button>
                        </div>
                    </div>

                    {/* Error message */}
                    {error && (
                        <div
                            style={{
                                background: "rgba(239,68,68,0.08)",
                                border: "1px solid rgba(239,68,68,0.25)",
                                borderRadius: "0.65rem",
                                padding: "0.65rem 1rem",
                                color: "#f87171",
                                fontSize: "0.82rem",
                                fontWeight: 600,
                                display: "flex",
                                alignItems: "center",
                                gap: "0.5rem",
                            }}
                        >
                            ⚠️ {error}
                        </div>
                    )}

                    {/* Attempt indicator */}
                    {attempts > 0 && !isLocked && (
                        <div style={{ display: "flex", gap: "6px", justifyContent: "center" }}>
                            {Array.from({ length: MAX_ATTEMPTS }).map((_, i) => (
                                <div
                                    key={i}
                                    style={{
                                        width: 8,
                                        height: 8,
                                        borderRadius: "50%",
                                        background: i < attempts ? "#ef4444" : "rgba(255,255,255,0.12)",
                                        transition: "background 0.3s",
                                    }}
                                />
                            ))}
                        </div>
                    )}

                    {/* Submit button */}
                    <button
                        type="submit"
                        disabled={!!isLocked || !password}
                        style={{
                            background: isLocked || !password
                                ? "rgba(245,158,11,0.35)"
                                : "linear-gradient(135deg, #f59e0b, #d97706)",
                            color: "#0a0a0a",
                            border: "none",
                            borderRadius: "9999px",
                            padding: "0.9rem",
                            fontSize: "0.95rem",
                            fontWeight: 800,
                            cursor: isLocked || !password ? "not-allowed" : "pointer",
                            transition: "all 0.25s",
                            letterSpacing: "0.03em",
                            boxShadow: isLocked || !password ? "none" : "0 4px 20px rgba(245,158,11,0.25)",
                        }}
                        onMouseEnter={e => { if (!isLocked && password) e.currentTarget.style.transform = "translateY(-1px)"; }}
                        onMouseLeave={e => { e.currentTarget.style.transform = "none"; }}
                    >
                        {isLocked ? `🔒 Locked (${remainingSeconds}s)` : "Unlock Admin Panel →"}
                    </button>
                </form>

                {/* Footer note */}
                <p
                    style={{
                        textAlign: "center",
                        color: "#4b5563",
                        fontSize: "0.72rem",
                        marginTop: "1.75rem",
                        lineHeight: 1.6,
                    }}
                >
                    🛡️ This panel is protected. Unauthorized access is prohibited.
                    <br />Session expires when the browser tab is closed.
                </p>
            </div>

            {/* Shake animation */}
            <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-8px); }
          40% { transform: translateX(8px); }
          60% { transform: translateX(-6px); }
          80% { transform: translateX(6px); }
        }
      `}</style>
        </div>
    );
}

export default AdminLogin;
