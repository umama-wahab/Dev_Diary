import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { blogAPI } from '../services/api';
import {
  HiOutlinePencilSquare, HiOutlineDocumentText,
  HiOutlineRectangleStack, HiOutlineUser, HiArrowRight,
} from 'react-icons/hi2';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ total: 0, loading: true });
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    blogAPI.getUserBlogs()
      .then((res) => {
        const blogs = res.data.blogs || res.data;
        setStats({ total: blogs.length, loading: false });
        setRecent(blogs.slice(0, 3));
      })
      .catch(() => setStats({ total: 0, loading: false }));
  }, []);

  const cards = [
    {
      label: 'Total posts',
      value: stats.loading ? '–' : stats.total,
      icon: HiOutlineDocumentText,
      color: 'bg-blue-50 text-[#2563EB]',
    },
    {
      label: 'Published',
      value: stats.loading ? '–' : stats.total,
      icon: HiOutlineRectangleStack,
      color: 'bg-emerald-50 text-[#10B981]',
    },
    {
      label: 'Member since',
      value: user?.createdAt
        ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
        : '–',
      icon: HiOutlineUser,
      color: 'bg-violet-50 text-violet-600',
    },
  ];

  const quickActions = [
    { label: 'Write a new post', desc: 'Start a new article', to: '/create', icon: HiOutlinePencilSquare, primary: true },
    { label: 'Manage posts', desc: 'Edit or delete your articles', to: '/manage', icon: HiOutlineRectangleStack, primary: false },
    { label: 'View profile', desc: 'See your public profile', to: '/profile', icon: HiOutlineUser, primary: false },
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-2xl font-bold text-[#0F172A]">
          Good {getGreeting()}, {user?.fullName?.split(' ')[0]} 👋
        </h1>
        <p className="text-[#64748B] text-sm mt-1">Here's what's happening with your blog today.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        {cards.map((c) => (
          <div key={c.label} className="bg-white border border-[#E2E8F0] rounded-xl p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-[#94A3B8] font-medium uppercase tracking-wide">{c.label}</p>
                <p className="text-2xl font-bold text-[#0F172A] mt-1">{c.value}</p>
              </div>
              <span className={`p-2 rounded-lg ${c.color}`}>
                <c.icon className="w-5 h-5" />
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick actions */}
        <div className="lg:col-span-1">
          <h2 className="text-sm font-semibold text-[#0F172A] mb-3 uppercase tracking-wide">Quick actions</h2>
          <div className="space-y-2">
            {quickActions.map((a) => (
              <Link
                key={a.to}
                to={a.to}
                className={`flex items-center gap-3 p-4 rounded-xl border transition-all ${
                  a.primary
                    ? 'bg-[#2563EB] border-[#2563EB] text-white hover:bg-[#1D4ED8]'
                    : 'bg-white border-[#E2E8F0] text-[#0F172A] hover:border-[#2563EB] hover:shadow-sm'
                }`}
              >
                <a.icon className={`w-5 h-5 flex-shrink-0 ${a.primary ? 'text-white' : 'text-[#64748B]'}`} />
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-semibold ${a.primary ? 'text-white' : 'text-[#0F172A]'}`}>{a.label}</p>
                  <p className={`text-xs truncate ${a.primary ? 'text-blue-100' : 'text-[#94A3B8]'}`}>{a.desc}</p>
                </div>
                <HiArrowRight className={`w-4 h-4 flex-shrink-0 ${a.primary ? 'text-white' : 'text-[#94A3B8]'}`} />
              </Link>
            ))}
          </div>
        </div>

        {/* Recent posts */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-[#0F172A] uppercase tracking-wide">Recent posts</h2>
            <Link to="/manage" className="text-xs text-[#2563EB] hover:text-[#1D4ED8] font-medium">View all →</Link>
          </div>
          <div className="bg-white border border-[#E2E8F0] rounded-xl divide-y divide-[#E2E8F0]">
            {stats.loading ? (
              <div className="p-8 text-center">
                <div className="w-6 h-6 border-2 border-[#2563EB] border-t-transparent rounded-full animate-spin mx-auto" />
              </div>
            ) : recent.length === 0 ? (
              <div className="p-10 text-center">
                <HiOutlinePencilSquare className="w-10 h-10 text-[#E2E8F0] mx-auto mb-3" />
                <p className="text-sm text-[#94A3B8]">No posts yet.</p>
                <Link to="/create" className="text-sm text-[#2563EB] font-medium mt-1 inline-block">Write your first post →</Link>
              </div>
            ) : (
              recent.map((blog) => (
                <div key={blog._id} className="flex items-center gap-4 p-4">
                  {blog.coverImage && (
                    <img src={blog.coverImage} alt="" className="w-12 h-12 object-cover rounded-lg flex-shrink-0" onError={(e) => e.target.style.display='none'} />
                  )}
                  <div className="flex-1 min-w-0">
                    <Link to={`/blogs/${blog._id}`} className="text-sm font-semibold text-[#0F172A] hover:text-[#2563EB] line-clamp-1 transition-colors">
                      {blog.title}
                    </Link>
                    <p className="text-xs text-[#94A3B8] mt-0.5">
                      {new Date(blog.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      {blog.category && <> · <span className="text-[#64748B]">{blog.category}</span></>}
                    </p>
                  </div>
                  <Link to={`/edit/${blog._id}`} className="text-xs text-[#64748B] hover:text-[#2563EB] transition-colors flex-shrink-0">
                    Edit
                  </Link>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Account info */}
      <div className="mt-8 bg-white border border-[#E2E8F0] rounded-xl p-6">
        <h2 className="text-sm font-semibold text-[#0F172A] uppercase tracking-wide mb-4">Account information</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Full name', value: user?.fullName },
            { label: 'Username', value: `@${user?.username}` },
            { label: 'Email', value: user?.email },
          ].map((f) => (
            <div key={f.label}>
              <p className="text-xs text-[#94A3B8] mb-0.5">{f.label}</p>
              <p className="text-sm font-medium text-[#0F172A] truncate">{f.value || '–'}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'morning';
  if (h < 17) return 'afternoon';
  return 'evening';
}
