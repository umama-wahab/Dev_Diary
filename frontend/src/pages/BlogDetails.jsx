import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { blogAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import {
  HiOutlineClock, HiOutlineHeart, HiHeart, HiOutlineShare,
  HiOutlinePencilSquare, HiOutlineTrash, HiArrowLeft, HiOutlineCalendar,
} from 'react-icons/hi2';

const CATEGORY_COLORS = {
  Technology: 'bg-blue-50 text-blue-700',
  Programming: 'bg-violet-50 text-violet-700',
  Design: 'bg-pink-50 text-pink-700',
  Business: 'bg-amber-50 text-amber-700',
  Education: 'bg-emerald-50 text-emerald-700',
  Lifestyle: 'bg-orange-50 text-orange-700',
};

function readingTime(content = '') {
  return Math.max(1, Math.ceil(content.trim().split(/\s+/).length / 200));
}

function renderContent(content) {
  // Basic markdown-to-HTML conversion for display
  return content
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/^(?!<[h|u|b|l])(.+)$/gm, (m) => m.startsWith('<') ? m : `<p>${m}</p>`);
}

export default function BlogDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [liking, setLiking] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    blogAPI.getOne(id)
      .then((res) => setBlog(res.data.blog || res.data))
      .catch(() => { toast.error('Post not found'); navigate('/blogs'); })
      .finally(() => setLoading(false));
  }, [id]);

  const isOwner = user && blog && (blog.author?._id === user._id || blog.author === user._id);
  const isLiked = blog?.likes?.includes(user?._id);

  const handleLike = async () => {
    if (!user) { toast.error('Sign in to like posts'); return; }
    setLiking(true);
    try {
      const res = await blogAPI.like(id);
      setBlog((b) => ({ ...b, likes: res.data.likes }));
    } catch {
      toast.error('Could not update like');
    } finally {
      setLiking(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this post permanently?')) return;
    setDeleting(true);
    try {
      await blogAPI.delete(id);
      toast.success('Post deleted');
      navigate('/manage');
    } catch {
      toast.error('Delete failed');
      setDeleting(false);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied to clipboard!');
  };

  if (loading) return (
    <div className="max-w-3xl mx-auto px-6 py-12 space-y-6 animate-pulse">
      <div className="skeleton h-6 w-24 rounded-full" />
      <div className="skeleton h-10 w-4/5 rounded" />
      <div className="skeleton h-5 w-1/3 rounded" />
      <div className="skeleton h-64 w-full rounded-2xl" />
      <div className="space-y-3 pt-4">
        {[...Array(6)].map((_, i) => <div key={i} className={`skeleton h-4 rounded ${i % 3 === 2 ? 'w-2/3' : 'w-full'}`} />)}
      </div>
    </div>
  );

  if (!blog) return null;

  const catColor = CATEGORY_COLORS[blog.category] || 'bg-slate-100 text-slate-600';
  const dateStr = new Date(blog.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      {/* Back */}
      <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 text-sm text-[#64748B] hover:text-[#0F172A] transition-colors mb-8">
        <HiArrowLeft className="w-4 h-4" /> Back
      </button>

      {/* Category */}
      <div className="flex items-center gap-2 mb-4">
        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${catColor}`}>{blog.category || 'General'}</span>
      </div>

      {/* Title */}
      <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] leading-tight mb-5">
        {blog.title}
      </h1>

      {/* Meta row */}
      <div className="flex flex-wrap items-center gap-4 mb-8 pb-6 border-b border-[#E2E8F0]">
        <div className="flex items-center gap-2">
          <span className="w-9 h-9 rounded-full bg-[#2563EB] text-white font-bold text-sm flex items-center justify-center">
            {blog.author?.fullName?.[0]?.toUpperCase() || 'A'}
          </span>
          <div>
            <p className="text-sm font-semibold text-[#0F172A]">{blog.author?.fullName || 'Unknown'}</p>
            <p className="text-xs text-[#94A3B8]">@{blog.author?.username || 'unknown'}</p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-xs text-[#94A3B8]">
          <HiOutlineCalendar className="w-3.5 h-3.5" /> {dateStr}
        </div>
        <div className="flex items-center gap-1 text-xs text-[#94A3B8]">
          <HiOutlineClock className="w-3.5 h-3.5" /> {readingTime(blog.content)} min read
        </div>
      </div>

      {/* Cover image */}
      {blog.coverImage && (
        <div className="rounded-2xl overflow-hidden mb-10 border border-[#E2E8F0]">
          <img src={blog.coverImage} alt={blog.title} className="w-full max-h-[420px] object-cover" onError={(e) => e.target.parentElement.style.display='none'} />
        </div>
      )}

      {/* Content */}
      <div
        className="prose-content text-[#0F172A]"
        dangerouslySetInnerHTML={{ __html: renderContent(blog.content || '') }}
      />

      {/* Tags */}
      {blog.tags?.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-10 pt-6 border-t border-[#E2E8F0]">
          {blog.tags.map((tag) => (
            <span key={tag} className="text-xs text-[#64748B] bg-[#F8FAFC] border border-[#E2E8F0] px-3 py-1 rounded-full">
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Action bar */}
      <div className="flex items-center justify-between mt-8 pt-6 border-t border-[#E2E8F0]">
        <div className="flex items-center gap-2">
          <button
            onClick={handleLike}
            disabled={liking}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
              isLiked
                ? 'bg-red-50 border-red-200 text-[#EF4444]'
                : 'bg-white border-[#E2E8F0] text-[#64748B] hover:border-red-200 hover:text-[#EF4444]'
            }`}
          >
            {isLiked ? <HiHeart className="w-4 h-4" /> : <HiOutlineHeart className="w-4 h-4" />}
            {blog.likes?.length || 0}
          </button>

          <button
            onClick={handleShare}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border border-[#E2E8F0] text-[#64748B] hover:border-[#2563EB] hover:text-[#2563EB] bg-white transition-all"
          >
            <HiOutlineShare className="w-4 h-4" /> Share
          </button>
        </div>

        {isOwner && (
          <div className="flex items-center gap-2">
            <Link
              to={`/edit/${blog._id}`}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border border-[#E2E8F0] text-[#64748B] hover:border-[#2563EB] hover:text-[#2563EB] bg-white transition-all"
            >
              <HiOutlinePencilSquare className="w-4 h-4" /> Edit
            </Link>
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border border-[#E2E8F0] text-[#EF4444] hover:bg-red-50 hover:border-red-200 bg-white transition-all"
            >
              <HiOutlineTrash className="w-4 h-4" />
              {deleting ? 'Deleting…' : 'Delete'}
            </button>
          </div>
        )}
      </div>

      {/* Author card */}
      <div className="mt-10 bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-6 flex items-center gap-4">
        <span className="w-14 h-14 rounded-full bg-[#2563EB] text-white font-bold text-xl flex items-center justify-center flex-shrink-0">
          {blog.author?.fullName?.[0]?.toUpperCase() || 'A'}
        </span>
        <div>
          <p className="font-bold text-[#0F172A]">{blog.author?.fullName || 'Unknown Author'}</p>
          <p className="text-sm text-[#94A3B8]">@{blog.author?.username || 'unknown'}</p>
          <p className="text-sm text-[#64748B] mt-1">Developer & writer on DevDiary</p>
        </div>
      </div>
    </div>
  );
}
