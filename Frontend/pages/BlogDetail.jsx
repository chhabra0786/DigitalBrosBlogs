import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

/* ── Static fallback data (same as Blogs.jsx) ───────────────────── */
const STATIC_BLOGS = [
    {
        _id: "s1",
        title: "How to Distribute Your Music",
        content: `Music distribution has changed dramatically over the last decade. Gone are the days when artists needed major label deals to get their music heard worldwide. Today, independent artists can upload their music directly to Digital Service Providers (DSPs) like Spotify, Apple Music, Amazon Music, Tidal, and dozens more — all from the comfort of their home studio.

At Digital Bros Distribution, we make this process seamless and transparent. Simply create an account, upload your tracks, set your release date, and we'll deliver your music to every major platform within 24–72 hours.

**Key Steps to Distribute Your Music:**

1. **Record and master your track** — Quality matters. Make sure your audio is professionally mixed and mastered.
2. **Prepare your metadata** — Title, artist name, ISRC code, genre, and artwork (3000×3000px minimum).
3. **Choose your platforms** — Select from 150+ DSPs and digital stores.
4. **Set a release date** — Plan at least 2–3 weeks ahead to allow for playlist pitching.
5. **Submit and track** — Monitor streams, royalties, and audience demographics from your dashboard.

Distribution is just the beginning. Once your music is live, the real work begins — marketing, playlist pitching, and building your fan community.`,
        image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=1200&auto=format&fit=crop&q=80",
        author: "Admin",
        category: "Distribution",
        createdAt: new Date().toISOString(),
    },
    {
        _id: "s2",
        title: "Top 10 Music Marketing Tips",
        content: `Marketing your music in 2025 is both an art and a science. With thousands of tracks released every single day, cutting through the noise requires strategy, consistency, and authenticity.

Here are 10 proven tips to grow your music career:

1. **Define Your Brand Identity** — Your image, sound, and story should be consistent across all platforms.
2. **Build an Email List** — Social media algorithms change; your email list is yours forever.
3. **Release Music Consistently** — Monthly or bi-monthly releases keep the algorithm in your corner.
4. **Leverage Short-Form Video** — TikTok and Instagram Reels are the fastest ways to go viral.
5. **Pitch to Playlists** — Spotify for Artists allows you to pitch unreleased music to editorial playlists.
6. **Collaborate with Other Artists** — Collaborations expand your reach exponentially.
7. **Engage Your Community** — Reply to comments, go live, share behind-the-scenes content.
8. **Use Music Blogs and Press** — Getting featured on blogs builds credibility and search engine presence.
9. **Run Targeted Ads** — Facebook and Instagram ads with small budgets can drive thousands of streams.
10. **Analyze Your Data** — Use analytics to understand what's working and double down on it.`,
        image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&auto=format&fit=crop&q=80",
        author: "Admin",
        category: "Marketing",
        createdAt: new Date().toISOString(),
    },
    {
        _id: "s3",
        title: "How Artists Earn from Streams",
        content: `Understanding streaming royalties can feel overwhelming at first, but once you break it down, it becomes much clearer. Here's everything you need to know about how streaming revenue works.

**How Royalties Are Calculated:**

Streaming platforms don't pay a fixed rate per stream. Instead, they use a "pro-rata" model — the platform collects all subscription and ad revenue, pools it together, then distributes it proportionally based on how many streams each artist received as a percentage of total streams.

**Average Rates Per Stream (2025):**
- Spotify: $0.003 – $0.005
- Apple Music: $0.007 – $0.01
- Tidal: $0.012 – $0.015
- Amazon Music: $0.004 – $0.006

**Two Types of Royalties:**
1. **Master Royalties** — Paid to the rights holder (usually the artist or label).
2. **Publishing Royalties** — Paid to the songwriter and publisher via PROs like ASCAP, BMI, or SESAC.

**Pro Tip:** Always register your music with a Performing Rights Organization (PRO) to collect 100% of your publishing royalties. Many independent artists leave thousands of dollars on the table by skipping this step.`,
        image: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=1200&auto=format&fit=crop&q=80",
        author: "Admin",
        category: "Streaming",
        createdAt: new Date().toISOString(),
    },
    {
        _id: "s4",
        title: "Building Your Brand as an Artist",
        content: `Your music brand is the sum total of how people perceive you — your name, your logo, your aesthetic, your story, and the emotions your music evokes. A strong brand doesn't just make you look good; it builds trust and creates loyal fans.

**Elements of a Strong Music Brand:**

**Visual Identity:**
- Professional logo and color palette
- Consistent artwork style across all releases
- High-quality press photos

**Online Presence:**
- A clean, professional website
- Active social media profiles (Instagram, TikTok, YouTube, Twitter/X)
- Optimized artist profiles on Spotify, Apple Music, etc.

**Your Story:**
- Write a compelling artist bio
- Share your journey authentically
- Let fans see the human behind the music

**Consistency is Key:**
Brands are built over time through repetition. Post regularly, maintain your aesthetic, and show up for your audience consistently. The artists who break through are rarely overnight successes — they're the ones who kept going when nobody was watching.`,
        image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1200&auto=format&fit=crop&q=80",
        author: "Admin",
        category: "Tips",
        createdAt: new Date().toISOString(),
    },
    {
        _id: "s5",
        title: "Spotify Playlist Pitching Guide",
        content: `Getting your track placed on a Spotify playlist — especially an editorial one — can be the single biggest boost to your streaming numbers. Even a small editorial playlist with 100,000 followers can generate tens of thousands of streams in a week.

**Types of Playlists:**

1. **Editorial Playlists** — Curated by Spotify's in-house team (e.g., RapCaviar, Today's Top Hits). These are the gold standard and require pitching through Spotify for Artists.
2. **Algorithmic Playlists** — Discover Weekly, Release Radar, Daily Mixes. These are powered by Spotify's algorithm and react to user behavior.
3. **Independent Curator Playlists** — Run by fans and influencers. You can pitch to these directly via SubmitHub, Groover, or social media outreach.

**How to Pitch to Spotify Editorial:**

1. Upload your music at least 7 days before release
2. Go to Spotify for Artists → Music → Upcoming
3. Fill in the pitch form: mood, genre, instruments, storyline
4. Be authentic and specific — generic pitches get ignored

**Tips for Independent Curators:**
- Research playlists that fit your genre
- Personalize every pitch message
- Follow up once, then move on`,
        image: "https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=1200&auto=format&fit=crop&q=80",
        author: "Admin",
        category: "Distribution",
        createdAt: new Date().toISOString(),
    },
    {
        _id: "s6",
        title: "Social Media Strategy for Musicians",
        content: `Short-form video has completely changed how music is discovered. A 15-second clip on TikTok or Instagram Reels can introduce your music to millions of people who would never have found it otherwise.

**Platform Breakdown:**

**TikTok** — The most powerful music discovery platform right now. Post consistently (once per day if possible), use trending sounds and hashtags, and show your authentic personality. The algorithm rewards consistency and engagement.

**Instagram Reels** — Great for a slightly older demographic. Focus on high-quality visuals, behind-the-scenes clips, and storytelling.

**YouTube Shorts** — Feeds into YouTube's massive search engine. Great for discoverability and building a long-term audience.

**Content Ideas for Musicians:**
- Behind-the-scenes studio sessions
- "How I made this beat" breakdowns
- Lyric videos and lyric reveals
- Day-in-the-life vlogs
- Live session recordings
- Reaction videos to your music going viral
- Collaborations and duets

**The 80/20 Rule:**
80% of your content should entertain, educate, or connect — 20% can be promotional. People don't follow artists to be sold to; they follow for the experience.`,
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=80",
        author: "Admin",
        category: "Marketing",
        createdAt: new Date().toISOString(),
    },
];

/* ── Read time estimator ────────────────────────────────────────── */
function readTime(text) {
    const words = text?.split(/\s+/).length || 0;
    return Math.max(1, Math.ceil(words / 200));
}

/* ── Format paragraphs / bold text simple renderer ─────────────── */
function RenderContent({ text }) {
    if (!text) return null;
    return (
        <div className="blog-body">
            {text.split("\n\n").map((para, i) => {
                const parts = para.split(/(\*\*[^*]+\*\*)/g);
                return (
                    <p key={i} style={{ marginBottom: "1.4rem", lineHeight: "1.85", color: "#d1d5db" }}>
                        {parts.map((part, j) =>
                            part.startsWith("**") && part.endsWith("**") ? (
                                <strong key={j} style={{ color: "#f9fafb", fontWeight: 700 }}>
                                    {part.slice(2, -2)}
                                </strong>
                            ) : (
                                <span key={j}>{part}</span>
                            )
                        )}
                    </p>
                );
            })}
        </div>
    );
}

/* ═══════════════════════════════════════════════════════════════════
   BlogDetail Component
════════════════════════════════════════════════════════════════════ */
function BlogDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [imgLoaded, setImgLoaded] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);

        // 1. Try static first (instant)
        const staticMatch = STATIC_BLOGS.find((b) => b._id === id);
        if (staticMatch) {
            setBlog(staticMatch);
            setLoading(false);
            return;
        }

        // 2. Fetch from API
        fetch(`http://localhost:5000/api/blogs/${id}`)
            .then((res) => {
                if (!res.ok) throw new Error("Not found");
                return res.json();
            })
            .then((data) => {
                setBlog(data);
                setLoading(false);
            })
            .catch(() => {
                setLoading(false);
            });
    }, [id]);

    const formatDate = (dateStr) => {
        const d = new Date(dateStr);
        return d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
    };

    /* ── Loading Skeleton ───────────────────────────────────────── */
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center" style={{ background: "#0a0a0a" }}>
                <div className="flex flex-col items-center gap-4">
                    <div className="w-14 h-14 rounded-full border-4 border-amber-400 border-t-transparent animate-spin" />
                    <p style={{ color: "#9ca3af" }}>Loading article…</p>
                </div>
            </div>
        );
    }

    /* ── Not Found ──────────────────────────────────────────────── */
    if (!blog) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-6" style={{ background: "#0a0a0a" }}>
                <span style={{ fontSize: "4rem" }}>🎵</span>
                <h2 style={{ color: "#f9fafb", fontSize: "1.5rem", fontWeight: 700 }}>Article not found</h2>
                <button
                    onClick={() => navigate("/blogs")}
                    style={{
                        background: "#f59e0b",
                        color: "#0a0a0a",
                        padding: "0.6rem 1.8rem",
                        borderRadius: "9999px",
                        fontWeight: 700,
                        border: "none",
                        cursor: "pointer",
                    }}
                >
                    ← Back to Blogs
                </button>
            </div>
        );
    }

    /* ── Main Detail View ───────────────────────────────────────── */
    return (
        <div style={{ background: "#0a0a0a", minHeight: "100vh" }}>

            {/* ── Top Bar ── */}
            <div
                style={{
                    background: "rgba(10,10,10,0.95)",
                    backdropFilter: "blur(12px)",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                    padding: "1rem 2rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                    position: "sticky",
                    top: 0,
                    zIndex: 50,
                }}
            >
                <button
                    onClick={() => navigate(-1)}
                    style={{
                        background: "rgba(255,255,255,0.06)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        color: "#f9fafb",
                        padding: "0.45rem 1.1rem",
                        borderRadius: "9999px",
                        cursor: "pointer",
                        fontSize: "0.85rem",
                        fontWeight: 600,
                        display: "flex",
                        alignItems: "center",
                        gap: "0.4rem",
                        transition: "all 0.2s",
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.12)"}
                    onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.06)"}
                >
                    ← Back
                </button>

                <span
                    style={{
                        background: "rgba(245,158,11,0.15)",
                        color: "#f59e0b",
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        padding: "0.3rem 0.9rem",
                        borderRadius: "9999px",
                        border: "1px solid rgba(245,158,11,0.3)",
                    }}
                >
                    {blog.category || "Music"}
                </span>

                <span style={{ marginLeft: "auto", color: "#6b7280", fontSize: "0.8rem" }}>
                    ⏱ {readTime(blog.content)} min read
                </span>
            </div>

            {/* ── Split Layout ── */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    minHeight: "calc(100vh - 64px)",
                }}
                className="blog-detail-grid"
            >
                {/* ══ LEFT — Content Panel ══ */}
                <div
                    style={{
                        padding: "3rem 3.5rem 4rem",
                        overflowY: "auto",
                        maxHeight: "calc(100vh - 64px)",
                        position: "sticky",
                        top: "64px",
                        display: "flex",
                        flexDirection: "column",
                        borderRight: "1px solid rgba(255,255,255,0.06)",
                    }}
                >
                    {/* Meta */}
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.5rem" }}>
                        <div
                            style={{
                                width: 36,
                                height: 36,
                                borderRadius: "50%",
                                background: "linear-gradient(135deg, #f59e0b, #d97706)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "0.85rem",
                                fontWeight: 700,
                                color: "#0a0a0a",
                                flexShrink: 0,
                            }}
                        >
                            {(blog.author || "A")[0].toUpperCase()}
                        </div>
                        <div>
                            <p style={{ color: "#f9fafb", fontSize: "0.85rem", fontWeight: 600 }}>{blog.author || "Admin"}</p>
                            <p style={{ color: "#6b7280", fontSize: "0.75rem" }}>{formatDate(blog.createdAt)}</p>
                        </div>
                    </div>

                    {/* Title */}
                    <h1
                        style={{
                            fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
                            fontWeight: 800,
                            color: "#f9fafb",
                            lineHeight: 1.25,
                            marginBottom: "1.5rem",
                            fontFamily: "'Fredoka', sans-serif",
                        }}
                    >
                        {blog.title}
                    </h1>

                    {/* Divider */}
                    <div
                        style={{
                            width: "4rem",
                            height: "3px",
                            background: "linear-gradient(90deg, #f59e0b, transparent)",
                            borderRadius: "9999px",
                            marginBottom: "2rem",
                        }}
                    />

                    {/* Body */}
                    <div style={{ flex: 1 }}>
                        <RenderContent text={blog.content} />
                    </div>

                    {/* Tags/Share row */}
                    <div
                        style={{
                            marginTop: "3rem",
                            paddingTop: "1.5rem",
                            borderTop: "1px solid rgba(255,255,255,0.06)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            flexWrap: "wrap",
                            gap: "1rem",
                        }}
                    >
                        <div style={{ display: "flex", gap: "0.5rem" }}>
                            {["Music", blog.category || "Blog"].map((tag) => (
                                <span
                                    key={tag}
                                    style={{
                                        background: "rgba(255,255,255,0.05)",
                                        border: "1px solid rgba(255,255,255,0.1)",
                                        color: "#9ca3af",
                                        fontSize: "0.75rem",
                                        padding: "0.3rem 0.8rem",
                                        borderRadius: "9999px",
                                    }}
                                >
                                    #{tag}
                                </span>
                            ))}
                        </div>
                        <button
                            onClick={() => navigate("/blogs")}
                            style={{
                                background: "rgba(245,158,11,0.1)",
                                border: "1px solid rgba(245,158,11,0.3)",
                                color: "#f59e0b",
                                padding: "0.5rem 1.2rem",
                                borderRadius: "9999px",
                                fontWeight: 600,
                                fontSize: "0.8rem",
                                cursor: "pointer",
                                transition: "all 0.25s",
                            }}
                            onMouseEnter={e => { e.currentTarget.style.background = "#f59e0b"; e.currentTarget.style.color = "#0a0a0a"; }}
                            onMouseLeave={e => { e.currentTarget.style.background = "rgba(245,158,11,0.1)"; e.currentTarget.style.color = "#f59e0b"; }}
                        >
                            ← More Articles
                        </button>
                    </div>
                </div>

                {/* ══ RIGHT — Image Panel ══ */}
                <div
                    style={{
                        position: "sticky",
                        top: "64px",
                        height: "calc(100vh - 64px)",
                        overflow: "hidden",
                    }}
                >
                    {/* Main image */}
                    <div style={{ position: "relative", height: "70%", overflow: "hidden" }}>
                        <img
                            src={blog.image}
                            alt={blog.title}
                            onLoad={() => setImgLoaded(true)}
                            style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                                transition: "opacity 0.6s ease, transform 8s ease",
                                opacity: imgLoaded ? 1 : 0,
                                transform: imgLoaded ? "scale(1.03)" : "scale(1)",
                            }}
                        />
                        {/* Gradient overlay */}
                        <div
                            style={{
                                position: "absolute",
                                inset: 0,
                                background: "linear-gradient(to bottom, rgba(10,10,10,0.1) 0%, rgba(10,10,10,0.7) 100%)",
                            }}
                        />
                    </div>

                    {/* Info card below image */}
                    <div
                        style={{
                            height: "30%",
                            background: "#111111",
                            padding: "2rem 2.5rem",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            gap: "1rem",
                            borderTop: "1px solid rgba(255,255,255,0.06)",
                        }}
                    >
                        <p style={{ color: "#6b7280", fontSize: "0.8rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                            About this Article
                        </p>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
                            {[
                                { icon: "✍️", label: "Author", value: blog.author || "Admin" },
                                { icon: "📅", label: "Published", value: formatDate(blog.createdAt) },
                                { icon: "🏷️", label: "Category", value: blog.category || "Music" },
                                { icon: "⏱", label: "Read Time", value: `${readTime(blog.content)} min` },
                            ].map(({ icon, label, value }) => (
                                <div key={label}>
                                    <p style={{ fontSize: "0.7rem", color: "#6b7280", marginBottom: "0.2rem" }}>
                                        {icon} {label}
                                    </p>
                                    <p style={{ fontSize: "0.9rem", fontWeight: 700, color: "#f9fafb" }}>{value}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Responsive Style ── */}
            <style>{`
        @media (max-width: 768px) {
          .blog-detail-grid {
            grid-template-columns: 1fr !important;
          }
          .blog-detail-grid > div:last-child {
            position: relative !important;
            height: 50vw !important;
            top: 0 !important;
          }
          .blog-detail-grid > div:first-child {
            padding: 2rem 1.5rem !important;
            max-height: none !important;
            position: relative !important;
          }
        }
      `}</style>
        </div>
    );
}

export default BlogDetail;
