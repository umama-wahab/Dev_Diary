import { useState, useEffect, useCallback } from 'react';
import { blogAPI } from '../services/api';
import BlogCard, { BlogCardSkeleton } from '../components/BlogCard';
import SearchBar from '../components/SearchBar';
import { HiOutlineDocumentText } from 'react-icons/hi2';

const CATEGORIES = ['All', 'Technology', 'Programming', 'Design', 'Business', 'Education', 'Lifestyle'];

export default function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [total, setTotal] = useState(0);

  const fetchBlogs = useCallback(async (reset = false) => {
    setLoading(true);
    try {
      const params = { page: reset ? 1 : page, limit: 9 };
      if (search) params.search = search;
      if (category) params.category = category;
      const res = await blogAPI.getAll(params);
      const data = res.data;
      const list = data.blogs || data;
      const tot = data.total || list.length;
      setTotal(tot);
      setBlogs(reset ? list : (prev) => [...prev, ...list]);
      setHasMore((reset ? 1 : page) * 9 < tot);
      if (reset) setPage(1);
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  }, [search, category, page]);

  // Re-fetch on filter/search change
  useEffect(() => {
    setPage(1);
    fetchBlogs(true);
  }, [search, category]);

  const handleSearch = (q) => { setSearch(q); };

  const handleFilter = (cat) => {
    setCategory(cat);
    setActiveCategory(cat || 'All');
  };

  const loadMore = () => {
    setPage((p) => p + 1);
  };

  // Load more when page changes (not on first load)
  useEffect(() => {
    if (page > 1) fetchBlogs(false);
  }, [page]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#0F172A]">Explore articles</h1>
        <p className="text-[#64748B] text-sm mt-1">
          {loading ? 'Loading…' : `${total} article${total !== 1 ? 's' : ''} from the community`}
        </p>
      </div>

      {/* Search + filter */}
      <div className="mb-10">
        <SearchBar onSearch={handleSearch} onFilter={handleFilter} activeCategory={activeCategory} />
      </div>

      {/* Grid */}
      {loading && blogs.length === 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(9)].map((_, i) => <BlogCardSkeleton key={i} />)}
        </div>
      ) : blogs.length === 0 ? (
        <div className="text-center py-24">
          <HiOutlineDocumentText className="w-14 h-14 text-[#E2E8F0] mx-auto mb-4" />
          <h3 className="text-base font-semibold text-[#0F172A] mb-1">No articles found</h3>
          <p className="text-sm text-[#94A3B8]">
            {search || category ? 'Try a different search term or category.' : 'Be the first to write one.'}
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((blog) => <BlogCard key={blog._id} blog={blog} />)}
          </div>

          {/* Load more */}
          {hasMore && (
            <div className="text-center mt-12">
              <button
                onClick={loadMore}
                disabled={loading}
                className="px-8 py-2.5 border border-[#E2E8F0] rounded-xl text-sm font-medium text-[#64748B] hover:border-[#2563EB] hover:text-[#2563EB] transition-all disabled:opacity-50"
              >
                {loading ? 'Loading…' : 'Load more articles'}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
