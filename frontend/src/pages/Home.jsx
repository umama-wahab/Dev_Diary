import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { blogAPI } from '../services/api';
import BlogCard, { BlogCardSkeleton } from '../components/BlogCard';
import { HiArrowRight, HiOutlinePencilSquare, HiSparkles } from 'react-icons/hi2';
import { useAuth } from '../context/AuthContext';

const STATS = [
  { label: 'Articles published', value: '2.4K+' },
  { label: 'Writers onboard', value: '840+' },
  { label: 'Monthly readers', value: '18K+' },
];

export default function Home() {
  const { user } = useAuth();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    blogAPI.getAll({ limit: 6 })
      .then((res) => setBlogs(res.data.blogs || res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-white border-b border-[#E2E8F0]">
        {/* Subtle grid background */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(#2563EB 1px, transparent 1px), linear-gradient(to right, #2563EB 1px, transparent 1px)`,
            backgroundSize: '48px 48px',
          }}
        />
        <div className="relative max-w-4xl mx-auto px-6 py-24 sm:py-32 text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] bg-blue-50 border border-blue-100 px-3 py-1 rounded-full mb-6">
            <HiSparkles className="w-3.5 h-3.5" />
            Where developers document and discover
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#0F172A] tracking-tight leading-tight mb-6">
            Write once.
            <br />
            <span className="text-[#2563EB]">Inspire many.</span>
          </h1>

          <p className="text-lg text-[#64748B] max-w-xl mx-auto mb-10 leading-relaxed">
            DevDiary is a minimalist platform for engineers and designers to share what they're building, learning, and shipping.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            {user ? (
              <Link
                to="/create"
                className="flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-6 py-3 rounded-xl font-semibold text-sm transition-colors"
              >
                <HiOutlinePencilSquare className="w-4 h-4" />
                Start writing
              </Link>
            ) : (
              <Link
                to="/register"
                className="flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-6 py-3 rounded-xl font-semibold text-sm transition-colors"
              >
                Get started — it's free
                <HiArrowRight className="w-4 h-4" />
              </Link>
            )}
            <Link
              to="/blogs"
              className="flex items-center gap-2 bg-white border border-[#E2E8F0] hover:border-[#2563EB] text-[#0F172A] px-6 py-3 rounded-xl font-semibold text-sm transition-all"
            >
              Browse articles
            </Link>
          </div>

          {/* Stats */}
          <div className="flex justify-center gap-10 mt-16 pt-10 border-t border-[#E2E8F0]">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl font-extrabold text-[#0F172A]">{s.value}</div>
                <div className="text-xs text-[#94A3B8] mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Latest Posts ── */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-2xl font-bold text-[#0F172A]">Latest articles</h2>
            <p className="text-[#64748B] text-sm mt-1">Fresh from the dev community</p>
          </div>
          <Link
            to="/blogs"
            className="flex items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
          >
            View all <HiArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => <BlogCardSkeleton key={i} />)}
          </div>
        ) : blogs.length === 0 ? (
          <div className="text-center py-20">
            <HiOutlinePencilSquare className="w-12 h-12 text-[#E2E8F0] mx-auto mb-3" />
            <p className="text-[#94A3B8] text-sm">No articles yet. Be the first to write one.</p>
            <Link to="/create" className="inline-block mt-4 text-sm font-medium text-[#2563EB]">
              Write the first post →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((blog) => <BlogCard key={blog._id} blog={blog} />)}
          </div>
        )}
      </section>

      {/* ── CTA strip ── */}
      {!user && (
        <section className="bg-[#0F172A] py-16">
          <div className="max-w-2xl mx-auto px-6 text-center">
            <h2 className="text-2xl font-bold text-white mb-3">Ready to start writing?</h2>
            <p className="text-[#94A3B8] text-sm mb-8">
              Join hundreds of developers documenting their journey.
            </p>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-8 py-3 rounded-xl font-semibold text-sm transition-colors"
            >
              Create your account
              <HiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
