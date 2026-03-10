import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const CATEGORIES = ["All", "Distribution", "Marketing", "Streaming", "Tips"];

const STATIC_BLOGS = [
  {
    _id: "s1",
    title: "How to Distribute Your Music",
    content: "Learn how to upload and distribute your music on Spotify, Apple Music, and all major streaming platforms easily using Digital Bros Distribution.",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&auto=format&fit=crop&q=80",
    author: "Admin",
    category: "Distribution",
    createdAt: new Date().toISOString(),
  },
  {
    _id: "s2",
    title: "Top 10 Music Marketing Tips",
    content: "Discover powerful marketing strategies to grow your audience, increase streams, and build a loyal fanbase for your music career.",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&auto=format&fit=crop&q=80",
    author: "Admin",
    category: "Marketing",
    createdAt: new Date().toISOString(),
  },
  {
    _id: "s3",
    title: "How Artists Earn from Streams",
    content: "Understand royalty systems, streaming revenue models, and how digital distribution platforms pay independent artists in 2025.",
    image: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=800&auto=format&fit=crop&q=80",
    author: "Admin",
    category: "Streaming",
    createdAt: new Date().toISOString(),
  },
  {
    _id: "s4",
    title: "Building Your Brand as an Artist",
    content: "Your music brand matters. Learn how to create a consistent visual identity and online presence that attracts fans and labels.",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&auto=format&fit=crop&q=80",
    author: "Admin",
    category: "Tips",
    createdAt: new Date().toISOString(),
  },
  {
    _id: "s5",
    title: "Spotify Playlist Pitching Guide",
    content: "Get your tracks into editorial and algorithmic playlists with our step-by-step guide to Spotify's playlist pitching tools.",
    image: "https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=800&auto=format&fit=crop&q=80",
    author: "Admin",
    category: "Distribution",
    createdAt: new Date().toISOString(),
  },
  {
    _id: "s6",
    title: "Social Media Strategy for Musicians",
    content: "Instagram Reels, TikTok, YouTube Shorts — learn how to use short-form video to go viral and grow your music audience fast.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80",
    author: "Admin",
    category: "Marketing",
    createdAt: new Date().toISOString(),
  },
];

function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/blogs")
      .then((res) => res.json())
      .then((data) => {
        // Merge API blogs with static fallback
        const apiBlogs = Array.isArray(data) ? data.map((b, i) => ({
          ...b,
          category: CATEGORIES[1 + (i % 4)],
        })) : [];
        setBlogs(apiBlogs.length > 0 ? apiBlogs : STATIC_BLOGS);
        setLoading(false);
      })
      .catch(() => {
        setBlogs(STATIC_BLOGS);
        setLoading(false);
      });
  }, []);

  const filtered = blogs.filter((b) => {
    const matchesSearch = b.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "All" || b.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-6" style={{ background: "#0a0a0a" }}>

      {/* Page Header */}
      <div className="text-center mb-12 animate-fadeInUp">
        <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "#f59e0b" }}>
          All Articles
        </p>
        <h1 className="text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Fredoka', sans-serif" }}>
          🎵 Music Blogs
        </h1>
        <p className="text-gray-400 max-w-xl mx-auto">
          Explore tips, guides, and insights from the world of music distribution and marketing.
        </p>
        <div className="section-divider mt-6" />
      </div>

      {/* Search Bar */}
      <div className="max-w-lg mx-auto mb-8 animate-fadeInUp delay-200">
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg">🔍</span>
          <input
            type="text"
            placeholder="Search blogs…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-full text-sm text-white outline-none focus:ring-2 transition-all duration-300"
            style={{
              background: "#1a1a1a",
              border: "1px solid rgba(245,158,11,0.2)",
              focusRingColor: "#f59e0b",
            }}
            onFocus={e => e.target.style.borderColor = "rgba(245,158,11,0.6)"}
            onBlur={e => e.target.style.borderColor = "rgba(245,158,11,0.2)"}
          />
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-12 animate-fadeInUp delay-300">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className="px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300"
            style={{
              background: activeCategory === cat ? "#f59e0b" : "rgba(255,255,255,0.05)",
              color: activeCategory === cat ? "#0a0a0a" : "#9ca3af",
              border: `1px solid ${activeCategory === cat ? "#f59e0b" : "rgba(255,255,255,0.08)"}`,
              transform: activeCategory === cat ? "scale(1.05)" : "scale(1)",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex flex-col items-center justify-center gap-4 py-20">
          <div className="w-12 h-12 rounded-full border-4 border-amber-400 border-t-transparent animate-spin" />
          <p className="text-gray-400 text-sm">Fetching latest posts…</p>
        </div>
      )}

      {/* Blog Cards Grid */}
      {!loading && (
        <>
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-5xl mb-4">🎼</p>
              <p className="text-gray-400 text-lg">No blogs found for "{search}"</p>
            </div>
          ) : (
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((blog, i) => (
                <div
                  key={blog._id}
                  className="blog-card rounded-2xl overflow-hidden animate-fadeInUp"
                  style={{
                    background: "#111111",
                    border: "1px solid rgba(255,255,255,0.06)",
                    animationDelay: `${i * 0.08}s`,
                  }}
                >
                  {/* Image */}
                  <div className="relative overflow-hidden h-52">
                    <img
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                      src={blog.image}
                      alt={blog.title}
                    />
                    <span
                      className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold"
                      style={{ background: "rgba(245,158,11,0.9)", color: "#0a0a0a" }}
                    >
                      {blog.category || "Music"}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3 text-xs text-gray-500">
                      <span>✍️ {blog.author || "Admin"}</span>
                      <span>•</span>
                      <span>📅 {formatDate(blog.createdAt)}</span>
                    </div>
                    <h2 className="text-lg font-semibold text-white mb-2 line-clamp-2 leading-snug">
                      {blog.title}
                    </h2>
                    <p className="text-gray-400 text-sm leading-relaxed line-clamp-3 mb-5">
                      {blog.description || blog.content?.slice(0, 140) + "…"}
                    </p>
                    <button
                      onClick={() => navigate(`/blog/${blog._id}`)}
                      className="flex items-center gap-1 text-sm font-semibold"
                      style={{ color: "#f59e0b", transition: "all 0.2s" }}
                      onMouseEnter={e => { e.currentTarget.style.color = "#d97706"; e.currentTarget.style.gap = "8px"; }}
                      onMouseLeave={e => { e.currentTarget.style.color = "#f59e0b"; e.currentTarget.style.gap = "4px"; }}
                    >
                      Read Full Article →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

    </div>
  );
}

export default Blogs;