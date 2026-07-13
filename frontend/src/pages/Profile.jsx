import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { blogAPI } from '../services/api';
import BlogCard, { BlogCardSkeleton } from '../components/BlogCard';
import { HiOutlineEnvelope, HiOutlineCalendar, HiOutlineDocumentText } from 'react-icons/hi2';

export default function Profile() {
  const { user } = useAuth();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    blogAPI.getUserBlogs()
      .then((res) => setBlogs(res.data.blogs || res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const joinDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : 'Unknown';

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      {/* Profile header */}
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 mb-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          {/* Avatar */}
          <div className="w-20 h-20 rounded-2xl bg-[#2563EB] text-white font-extrabold text-3xl flex items-center justify-center flex-shrink-0">
            {user?.fullName?.[0]?.toUpperCase() || 'U'}
          </div>

          {/* Info */}
          <div className="flex-1">
            <h1 className="text-xl font-bold text-[#0F172A]">{user?.fullName}</h1>
            <p className="text-[#64748B] text-sm mt-0.5">@{user?.username}</p>
            <div className="flex flex-wrap gap-4 mt-3">
              <span className="flex items-center gap-1.5 text-xs text-[#94A3B8]">
                <HiOutlineEnvelope className="w-3.5 h-3.5" /> {user?.email}
              </span>
              <span className="flex items-center gap-1.5 text-xs text-[#94A3B8]">
                <HiOutlineCalendar className="w-3.5 h-3.5" /> Joined {joinDate}
              </span>
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-6 sm:ml-auto">
            <div className="text-center">
              <p className="text-2xl font-bold text-[#0F172A]">{blogs.length}</p>
              <p className="text-xs text-[#94A3B8] mt-0.5">Articles</p>
            </div>
          </div>
        </div>
      </div>

      {/* Articles */}
      <div>
        <h2 className="text-base font-bold text-[#0F172A] mb-5 flex items-center gap-2">
          <HiOutlineDocumentText className="w-4 h-4 text-[#64748B]" />
          My articles
        </h2>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[...Array(3)].map((_, i) => <BlogCardSkeleton key={i} />)}
          </div>
        ) : blogs.length === 0 ? (
          <div className="text-center py-16 bg-white border border-[#E2E8F0] rounded-2xl">
            <HiOutlineDocumentText className="w-10 h-10 text-[#E2E8F0] mx-auto mb-3" />
            <p className="text-sm text-[#94A3B8]">No articles yet. Start writing to see them here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {blogs.map((blog) => <BlogCard key={blog._id} blog={blog} />)}
          </div>
        )}
      </div>
    </div>
  );
}
