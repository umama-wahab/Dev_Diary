import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { blogAPI } from '../services/api';
import toast from 'react-hot-toast';
import {
  HiOutlinePencilSquare, HiOutlineTrash, HiOutlineClock,
  HiOutlineDocumentText, HiOutlinePlus,
} from 'react-icons/hi2';

const CATEGORY_COLORS = {
  Technology: 'bg-blue-50 text-blue-700',
  Programming: 'bg-violet-50 text-violet-700',
  Design: 'bg-pink-50 text-pink-700',
  Business: 'bg-amber-50 text-amber-700',
  Education: 'bg-emerald-50 text-emerald-700',
  Lifestyle: 'bg-orange-50 text-orange-700',
};

export default function ManageBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    blogAPI.getUserBlogs()
      .then((res) => setBlogs(res.data.blogs || res.data))
      .catch(() => toast.error('Could not load your posts'))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this post permanently?')) return;
    setDeletingId(id);
    try {
      await blogAPI.delete(id);
      setBlogs((prev) => prev.filter((b) => b._id !== id));
      toast.success('Post deleted');
    } catch {
      toast.error('Delete failed');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A]">Manage posts</h1>
          <p className="text-[#64748B] text-sm mt-1">
            {blogs.length} {blogs.length === 1 ? 'post' : 'posts'} published
          </p>
        </div>
        <Link
          to="/create"
          className="flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
        >
          <HiOutlinePlus className="w-4 h-4" /> New post
        </Link>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white border border-[#E2E8F0] rounded-xl p-4 flex gap-4 animate-pulse">
              <div className="skeleton w-16 h-16 rounded-lg flex-shrink-0" />
              <div className="flex-1 space-y-2 pt-1">
                <div className="skeleton h-4 w-3/4 rounded" />
                <div className="skeleton h-3 w-1/2 rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : blogs.length === 0 ? (
        <div className="text-center py-24 bg-white border border-[#E2E8F0] rounded-2xl">
          <HiOutlineDocumentText className="w-12 h-12 text-[#E2E8F0] mx-auto mb-3" />
          <h3 className="text-base font-semibold text-[#0F172A] mb-1">No posts yet</h3>
          <p className="text-sm text-[#94A3B8] mb-5">Start writing to see your posts here.</p>
          <Link
            to="/create"
            className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
          >
            <HiOutlinePlus className="w-4 h-4" /> Write your first post
          </Link>
        </div>
      ) : (
        <div className="bg-white border border-[#E2E8F0] rounded-2xl divide-y divide-[#E2E8F0] overflow-hidden">
          {blogs.map((blog) => {
            const catColor = CATEGORY_COLORS[blog.category] || 'bg-slate-100 text-slate-600';
            const dateStr = new Date(blog.createdAt).toLocaleDateString('en-US', {
              month: 'short', day: 'numeric', year: 'numeric',
            });

            return (
              <div key={blog._id} className="flex items-center gap-4 p-4 hover:bg-[#F8FAFC] transition-colors">
                {/* Cover thumbnail */}
                <div className="w-16 h-16 rounded-lg bg-[#F1F5F9] flex-shrink-0 overflow-hidden">
                  {blog.coverImage ? (
                    <img
                      src={blog.coverImage}
                      alt=""
                      className="w-full h-full object-cover"
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <HiOutlineDocumentText className="w-6 h-6 text-[#CBD5E1]" />
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/blogs/${blog._id}`}
                    className="text-sm font-semibold text-[#0F172A] hover:text-[#2563EB] transition-colors line-clamp-1"
                  >
                    {blog.title}
                  </Link>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${catColor}`}>
                      {blog.category || 'Uncategorized'}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-[#94A3B8]">
                      <HiOutlineClock className="w-3 h-3" /> {dateStr}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <Link
                    to={`/edit/${blog._id}`}
                    className="flex items-center gap-1.5 text-xs font-medium text-[#64748B] border border-[#E2E8F0] px-3 py-1.5 rounded-lg hover:border-[#2563EB] hover:text-[#2563EB] transition-all bg-white"
                  >
                    <HiOutlinePencilSquare className="w-3.5 h-3.5" /> Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(blog._id)}
                    disabled={deletingId === blog._id}
                    className="flex items-center gap-1.5 text-xs font-medium text-[#EF4444] border border-[#E2E8F0] px-3 py-1.5 rounded-lg hover:bg-red-50 hover:border-red-200 transition-all bg-white disabled:opacity-50"
                  >
                    <HiOutlineTrash className="w-3.5 h-3.5" />
                    {deletingId === blog._id ? '…' : 'Delete'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
