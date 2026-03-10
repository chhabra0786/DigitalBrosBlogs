import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CATEGORIES = ["Distribution", "Marketing", "Streaming", "Tips"];

function AdminUpload() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        title: "",
        content: "",
        author: "Admin",
        image: "",
        category: "Distribution",
    });
    const [status, setStatus] = useState(null); // null | "loading" | "success" | "error"
    const [errMsg, setErrMsg] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.title || !form.content || !form.image) {
            setErrMsg("Title, Content, and Image URL are required.");
            setStatus("error");
            return;
        }
        setStatus("loading");
        setErrMsg("");
        try {
            const res = await fetch("http://localhost:5000/api/blogs", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            if (!res.ok) throw new Error("Server error");
            setStatus("success");
            setForm({ title: "", content: "", author: "Admin", image: "", category: "Distribution" });
        } catch {
            setErrMsg("Failed to publish. Make sure the backend is running.");
            setStatus("error");
        }
    };

    /* ── Styles ─────────────────────────────────────────────── */
    const inputStyle = {
        width: "100%",
        background: "#1a1a1a",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: "0.75rem",
        color: "#f9fafb",
        padding: "0.85rem 1rem",
        fontSize: "0.9rem",
        outline: "none",
        transition: "border-color 0.2s",
        resize: "vertical",
        fontFamily: "inherit",
    };

    const labelStyle = {
        display: "block",
        color: "#9ca3af",
        fontSize: "0.8rem",
        fontWeight: 600,
        textTransform: "uppercase",
        letterSpacing: "0.07em",
        marginBottom: "0.5rem",
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                background: "#0a0a0a",
                paddingTop: "6rem",
                paddingBottom: "4rem",
                paddingLeft: "1.5rem",
                paddingRight: "1.5rem",
            }}
        >
            <div style={{ maxWidth: "760px", margin: "0 auto" }}>

                {/* Header */}
                <div style={{ marginBottom: "2.5rem" }}>
                    <button
                        onClick={() => navigate("/")}
                        style={{
                            background: "transparent",
                            border: "none",
                            color: "#6b7280",
                            cursor: "pointer",
                            fontSize: "0.85rem",
                            marginBottom: "1.2rem",
                            padding: 0,
                            display: "flex",
                            alignItems: "center",
                            gap: "0.4rem",
                        }}
                    >
                        ← Back to Home
                    </button>
                    <p style={{ color: "#f59e0b", fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "0.5rem" }}>
                        Admin Panel
                    </p>
                    <h1 style={{ color: "#f9fafb", fontSize: "2.2rem", fontWeight: 800, fontFamily: "'Fredoka', sans-serif" }}>
                        📝 Publish New Blog
                    </h1>
                    <div style={{ width: "3.5rem", height: "3px", background: "linear-gradient(90deg, #f59e0b, transparent)", borderRadius: "9999px", marginTop: "0.75rem" }} />
                </div>

                {/* Form Card */}
                <form
                    onSubmit={handleSubmit}
                    style={{
                        background: "#111111",
                        border: "1px solid rgba(255,255,255,0.07)",
                        borderRadius: "1.25rem",
                        padding: "2.5rem",
                        display: "flex",
                        flexDirection: "column",
                        gap: "1.6rem",
                    }}
                >
                    {/* Title */}
                    <div>
                        <label style={labelStyle}>Blog Title *</label>
                        <input
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            placeholder="e.g. How to Get on Spotify Editorial Playlists"
                            style={inputStyle}
                            onFocus={e => e.target.style.borderColor = "rgba(245,158,11,0.6)"}
                            onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
                        />
                    </div>

                    {/* Author + Category row */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.2rem" }}>
                        <div>
                            <label style={labelStyle}>Author</label>
                            <input
                                name="author"
                                value={form.author}
                                onChange={handleChange}
                                placeholder="Admin"
                                style={inputStyle}
                                onFocus={e => e.target.style.borderColor = "rgba(245,158,11,0.6)"}
                                onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
                            />
                        </div>
                        <div>
                            <label style={labelStyle}>Category</label>
                            <select
                                name="category"
                                value={form.category}
                                onChange={handleChange}
                                style={{ ...inputStyle, cursor: "pointer" }}
                                onFocus={e => e.target.style.borderColor = "rgba(245,158,11,0.6)"}
                                onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
                            >
                                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                    </div>

                    {/* Image URL */}
                    <div>
                        <label style={labelStyle}>Image URL *</label>
                        <input
                            name="image"
                            value={form.image}
                            onChange={handleChange}
                            placeholder="https://images.unsplash.com/photo-xxx?w=1200"
                            style={inputStyle}
                            onFocus={e => e.target.style.borderColor = "rgba(245,158,11,0.6)"}
                            onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
                        />
                        {form.image && (
                            <div style={{ marginTop: "0.75rem", borderRadius: "0.75rem", overflow: "hidden", height: "180px" }}>
                                <img
                                    src={form.image}
                                    alt="Preview"
                                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                    onError={e => e.target.style.display = "none"}
                                />
                            </div>
                        )}
                    </div>

                    {/* Content */}
                    <div>
                        <label style={labelStyle}>Content *</label>
                        <textarea
                            name="content"
                            value={form.content}
                            onChange={handleChange}
                            placeholder="Write your full blog article here. Use double line breaks for new paragraphs. Use **bold text** for emphasis."
                            rows={14}
                            style={{ ...inputStyle, minHeight: "320px" }}
                            onFocus={e => e.target.style.borderColor = "rgba(245,158,11,0.6)"}
                            onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
                        />
                        <p style={{ color: "#6b7280", fontSize: "0.75rem", marginTop: "0.4rem" }}>
                            Tip: Use <code style={{ color: "#f59e0b" }}>**text**</code> for bold, double line breaks for new paragraphs.
                        </p>
                    </div>

                    {/* Status Messages */}
                    {status === "success" && (
                        <div style={{
                            background: "rgba(34,197,94,0.1)",
                            border: "1px solid rgba(34,197,94,0.3)",
                            borderRadius: "0.75rem",
                            padding: "1rem 1.25rem",
                            color: "#4ade80",
                            fontWeight: 600,
                            display: "flex",
                            alignItems: "center",
                            gap: "0.6rem",
                        }}>
                            ✅ Blog published successfully! It will appear on the website now.
                        </div>
                    )}
                    {status === "error" && (
                        <div style={{
                            background: "rgba(239,68,68,0.1)",
                            border: "1px solid rgba(239,68,68,0.3)",
                            borderRadius: "0.75rem",
                            padding: "1rem 1.25rem",
                            color: "#f87171",
                            fontWeight: 600,
                        }}>
                            ❌ {errMsg}
                        </div>
                    )}

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={status === "loading"}
                        style={{
                            background: status === "loading" ? "rgba(245,158,11,0.5)" : "#f59e0b",
                            color: "#0a0a0a",
                            border: "none",
                            borderRadius: "9999px",
                            padding: "0.9rem 2.5rem",
                            fontSize: "1rem",
                            fontWeight: 800,
                            cursor: status === "loading" ? "not-allowed" : "pointer",
                            transition: "all 0.25s",
                            alignSelf: "flex-start",
                            letterSpacing: "0.03em",
                        }}
                        onMouseEnter={e => { if (status !== "loading") e.currentTarget.style.background = "#d97706"; }}
                        onMouseLeave={e => { if (status !== "loading") e.currentTarget.style.background = "#f59e0b"; }}
                    >
                        {status === "loading" ? "Publishing…" : "🚀 Publish Blog"}
                    </button>
                </form>

                {/* Info Box */}
                <div style={{
                    marginTop: "2rem",
                    background: "rgba(245,158,11,0.06)",
                    border: "1px solid rgba(245,158,11,0.2)",
                    borderRadius: "1rem",
                    padding: "1.5rem",
                }}>
                    <p style={{ color: "#f59e0b", fontWeight: 700, marginBottom: "0.6rem" }}>ℹ️ How Blog Upload Works</p>
                    <ul style={{ color: "#9ca3af", fontSize: "0.85rem", lineHeight: "1.8", paddingLeft: "1.2rem" }}>
                        <li>Fill in the form above and click <strong style={{ color: "#f9fafb" }}>Publish Blog</strong>.</li>
                        <li>Your blog is saved to <strong style={{ color: "#f9fafb" }}>MongoDB</strong> via the backend API.</li>
                        <li>It instantly appears on the <strong style={{ color: "#f9fafb" }}>Blogs page</strong> for all visitors.</li>
                        <li>For images, paste any public image URL (Unsplash, Cloudinary, etc.).</li>
                        <li>To upload images directly, a cloud service like <strong style={{ color: "#f9fafb" }}>Cloudinary</strong> can be added later.</li>
                    </ul>
                </div>

            </div>
        </div>
    );
}

export default AdminUpload;
