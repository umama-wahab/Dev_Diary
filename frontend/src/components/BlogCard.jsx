import { Link } from 'react-router-dom';
import { HiOutlineClock, HiOutlineHeart, HiOutlineUser } from 'react-icons/hi2';

const CATEGORY_COLORS = {
  Technology: 'bg-blue-50 text-blue-700',
  Programming: 'bg-violet-50 text-violet-700',
  Design: 'bg-pink-50 text-pink-700',
  Business: 'bg-amber-50 text-amber-700',
  Education: 'bg-emerald-50 text-emerald-700',
  Lifestyle: 'bg-orange-50 text-orange-700',
};

function readingTime(content = '') {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

export default function BlogCard({ blog, compact = false }) {
  const timeStr = blog.createdAt
    ? new Date(blog.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : '';

  const categoryColor = CATEGORY_COLORS[blog.category] || 'bg-slate-100 text-slate-600';

  return (
    <article className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col">
      {/* Cover */}
      {blog.coverImage && (
        <Link to={`/blogs/${blog._id}`} className="block overflow-hidden h-44">
          <img
            src={blog.coverImage}
            alt={blog.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
        </Link>
      )}

      <div className="p-5 flex flex-col flex-1">
        {/* Category */}
        <div className="flex items-center justify-between mb-3">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${categoryColor}`}>
            {blog.category || 'General'}
          </span>
          <div className="flex items-center gap-1 text-[#94A3B8] text-xs">
            <HiOutlineHeart className="w-3.5 h-3.5" />
            <span>{blog.likes?.length || 0}</span>
          </div>
        </div>

        {/* Title */}
        <Link to={`/blogs/${blog._id}`}>
          <h2 className="font-bold text-[#0F172A] text-base leading-snug mb-2 hover:text-[#2563EB] transition-colors line-clamp-2">
            {blog.title}
          </h2>
        </Link>

        {/* Excerpt */}
        {!compact && (
          <p className="text-[#64748B] text-sm leading-relaxed line-clamp-2 mb-4 flex-1">
            {blog.content?.replace(/<[^>]*>/g, '').slice(0, 120)}…
          </p>
        )}

        {/* Tags */}
        {blog.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {blog.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="text-xs text-[#64748B] bg-[#F8FAFC] border border-[#E2E8F0] px-2 py-0.5 rounded-full">
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-[#E2E8F0] mt-auto">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-full bg-[#2563EB] text-white text-xs font-bold flex items-center justify-center">
              {blog.author?.fullName?.[0]?.toUpperCase() || <HiOutlineUser className="w-3.5 h-3.5" />}
            </span>
            <div>
              <p className="text-xs font-medium text-[#0F172A]">{blog.author?.fullName || 'Unknown'}</p>
              <p className="text-xs text-[#94A3B8]">{timeStr}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-[#94A3B8] text-xs">
            <HiOutlineClock className="w-3.5 h-3.5" />
            <span>{readingTime(blog.content)} min</span>
          </div>
        </div>
      </div>
    </article>
  );
}

// Skeleton loader
export function BlogCardSkeleton() {
  return (
    <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
      <div className="skeleton h-44 w-full" />
      <div className="p-5 space-y-3">
        <div className="skeleton h-4 w-20 rounded-full" />
        <div className="skeleton h-5 w-full rounded" />
        <div className="skeleton h-4 w-3/4 rounded" />
        <div className="skeleton h-4 w-1/2 rounded" />
        <div className="flex justify-between pt-4 border-t border-[#E2E8F0] items-center">
          <div className="flex gap-2 items-center">
            <div className="skeleton w-7 h-7 rounded-full" />
            <div className="space-y-1">
              <div className="skeleton h-3 w-20 rounded" />
              <div className="skeleton h-3 w-16 rounded" />
            </div>
          </div>
          <div className="skeleton h-3 w-12 rounded" />
        </div>
      </div>
    </div>
  );
}
