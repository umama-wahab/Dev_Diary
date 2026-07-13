import { useState } from 'react';
import { HiOutlineMagnifyingGlass, HiXMark } from 'react-icons/hi2';

const CATEGORIES = ['All', 'Technology', 'Programming', 'Design', 'Business', 'Education', 'Lifestyle'];

export default function SearchBar({ onSearch, onFilter, activeCategory = 'All' }) {
  const [query, setQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(query.trim());
  };

  const clearSearch = () => {
    setQuery('');
    onSearch('');
  };

  return (
    <div className="space-y-4">
      {/* Search input */}
      <form onSubmit={handleSearch} className="relative">
        <HiOutlineMagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#94A3B8]" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by title, tag, or author…"
          className="w-full pl-11 pr-10 py-3 bg-white border border-[#E2E8F0] rounded-xl text-sm text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 transition-all"
        />
        {query && (
          <button type="button" onClick={clearSearch} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#64748B]">
            <HiXMark className="w-4 h-4" />
          </button>
        )}
      </form>

      {/* Category filter pills */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => onFilter(cat === 'All' ? '' : cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-150 ${
              activeCategory === cat
                ? 'bg-[#2563EB] text-white'
                : 'bg-white border border-[#E2E8F0] text-[#64748B] hover:border-[#2563EB] hover:text-[#2563EB]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}
