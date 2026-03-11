import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const CATEGORIES = ["All", "Distribution", "Marketing", "Streaming", "Tips"];

const CATEGORY_MAP = (blog, i) => {
  const cats = ["Distribution", "Marketing", "Streaming", "Tips"];
  return cats[i % cats.length];
};

function Cards() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://digitalbrosblogs-1.onrender.com/api/blogs")
      .then((res) => res.json())
      .then((data) => {
        setBlogs(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  };

  if (loading) {
    return (
      <div className="min-h-[40vh] flex flex-col items-center justify-center gap-6 py-20"
        style={{ background: "#0a0a0a" }}>
        <div className="w-12 h-12 rounded-full border-4 border-amber-400 border-t-transparent animate-spin" />
        <p className="text-gray-400 text-sm">Loading the latest blogs…</p>
      </div>
    );
  }

  if (!blogs.length) {
    return (
      <div className="min-h-[40vh] flex flex-col items-center justify-center gap-4 py-20"
        style={{ background: "#0a0a0a" }}>
        <span className="text-5xl">🎵</span>
        <p className="text-gray-400">No blogs published yet. Check back soon!</p>
      </div>
    );
  }

  return (
    <section style={{ background: "#0a0a0a" }} className="py-20 px-6">

      {/* Section Header */}
      <div className="text-center mb-14">
        <p className="text-xs font-semibold uppercase tracking-widest mb-3"
          style={{ color: "#f59e0b" }}>
          Latest Posts
        </p>
        <h2 className="text-4xl font-bold text-white mb-4"
          style={{ fontFamily: "'Fredoka', sans-serif" }}>
          Trending Music Blogs
        </h2>
        <div className="section-divider" />
      </div>

      {/* Cards Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.slice(0, 6).map((blog, i) => {
          const cat = CATEGORY_MAP(blog, i);
          return (
            <div
              key={blog._id}
              className="blog-card rounded-2xl overflow-hidden animate-fadeInUp"
              style={{
                background: "#111111",
                border: "1px solid rgba(255,255,255,0.06)",
                animationDelay: `${i * 0.1}s`,
              }}
            >
              {/* Image */}
              <div className="relative overflow-hidden h-52">
                <img
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  src={blog.image}
                  alt={blog.title}
                />
                {/* Category Badge */}
                <span
                  className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold"
                  style={{ background: "rgba(245,158,11,0.9)", color: "#0a0a0a" }}
                >
                  {cat}
                </span>
              </div>

              {/* Body */}
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3 text-xs text-gray-500">
                  <span>✍️ {blog.author || "Admin"}</span>
                  <span>•</span>
                  <span>📅 {formatDate(blog.createdAt)}</span>
                </div>

                <h3 className="text-lg font-semibold text-white mb-2 leading-snug line-clamp-2">
                  {blog.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed line-clamp-3 mb-5">
                  {blog.description || blog.content?.slice(0, 120) + "…"}
                </p>

                <button
                  onClick={() => navigate(`/blog/${blog._id}`)}
                  className="flex items-center gap-2 text-sm font-semibold transition-colors duration-300"
                  style={{ color: "#f59e0b" }}
                  onMouseEnter={e => e.currentTarget.style.color = "#d97706"}
                  onMouseLeave={e => e.currentTarget.style.color = "#f59e0b"}
                >
                  Read More →
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* See All Button */}
      {blogs.length > 6 && (
        <div className="text-center mt-12">
          <button
            onClick={() => navigate("/blogs")}
            className="px-8 py-3 rounded-full font-semibold text-black amber-gradient-btn"
          >
            See All Blogs →
          </button>
        </div>
      )}

    </section>
  );
}

export default Cards;
