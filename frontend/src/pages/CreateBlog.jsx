import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { blogAPI } from '../services/api';
import toast from 'react-hot-toast';
import { HiOutlinePhoto, HiOutlineTag, HiXMark } from 'react-icons/hi2';

const CATEGORIES = ['Technology', 'Programming', 'Design', 'Business', 'Education', 'Lifestyle'];

export default function CreateBlog() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '', category: '', coverImage: '', content: '', tags: [],
  });
  const [tagInput, setTagInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Title is required';
    if (!form.category) e.category = 'Please select a category';
    if (!form.content.trim() || form.content.length < 50) e.content = 'Content must be at least 50 characters';
    return e;
  };

  const addTag = (e) => {
    if ((e.key === 'Enter' || e.key === ',') && tagInput.trim()) {
      e.preventDefault();
      const tag = tagInput.trim().toLowerCase().replace(/^#/, '');
      if (tag && !form.tags.includes(tag) && form.tags.length < 5) {
        setForm((f) => ({ ...f, tags: [...f.tags, tag] }));
      }
      setTagInput('');
    }
  };

  const removeTag = (tag) => setForm((f) => ({ ...f, tags: f.tags.filter((t) => t !== tag) }));

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      const res = await blogAPI.create(form);
      toast.success('Post published!');
      navigate(`/blogs/${res.data.blog?._id || res.data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to publish');
    } finally {
      setLoading(false);
    }
  };

  const wordCount = form.content.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#0F172A]">Write a new post</h1>
        <p className="text-[#64748B] text-sm mt-1">Share your ideas with the dev community.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-[#0F172A] mb-1.5">Post title *</label>
          <input
            value={form.title}
            onChange={set('title')}
            placeholder="What's this post about?"
            maxLength={120}
            className={`w-full px-4 py-3 border rounded-xl text-base font-semibold placeholder-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition-all ${
              errors.title ? 'border-[#EF4444]' : 'border-[#E2E8F0] focus:border-[#2563EB]'
            }`}
          />
          <div className="flex justify-between mt-1">
            {errors.title ? <p className="text-xs text-[#EF4444]">{errors.title}</p> : <span />}
            <p className="text-xs text-[#94A3B8]">{form.title.length}/120</p>
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-[#0F172A] mb-1.5">Category *</label>
          <select
            value={form.category}
            onChange={set('category')}
            className={`w-full px-4 py-2.5 border rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition-all ${
              errors.category ? 'border-[#EF4444]' : 'border-[#E2E8F0] focus:border-[#2563EB]'
            }`}
          >
            <option value="">Select a category</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {errors.category && <p className="text-xs text-[#EF4444] mt-1">{errors.category}</p>}
        </div>

        {/* Cover Image */}
        <div>
          <label className="block text-sm font-medium text-[#0F172A] mb-1.5">
            <span className="flex items-center gap-1.5"><HiOutlinePhoto className="w-4 h-4" /> Cover image URL</span>
          </label>
          <input
            value={form.coverImage}
            onChange={set('coverImage')}
            placeholder="https://images.unsplash.com/..."
            className="w-full px-4 py-2.5 border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 transition-all"
          />
          {form.coverImage && (
            <div className="mt-2 rounded-xl overflow-hidden h-40 border border-[#E2E8F0]">
              <img src={form.coverImage} alt="Preview" className="w-full h-full object-cover" onError={(e) => e.target.style.display='none'} />
            </div>
          )}
        </div>

        {/* Content */}
        <div>
          <label className="block text-sm font-medium text-[#0F172A] mb-1.5">Content *</label>
          <textarea
            value={form.content}
            onChange={set('content')}
            placeholder="Write your article here… Markdown-style formatting works great."
            rows={18}
            className={`w-full px-4 py-3 border rounded-xl text-sm leading-relaxed resize-y font-mono focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition-all ${
              errors.content ? 'border-[#EF4444]' : 'border-[#E2E8F0] focus:border-[#2563EB]'
            }`}
          />
          <div className="flex justify-between mt-1">
            {errors.content ? <p className="text-xs text-[#EF4444]">{errors.content}</p> : <span />}
            <p className="text-xs text-[#94A3B8]">{wordCount} words · ~{Math.max(1, Math.ceil(wordCount / 200))} min read</p>
          </div>
        </div>

        {/* Tags */}
        <div>
          <label className="block text-sm font-medium text-[#0F172A] mb-1.5">
            <span className="flex items-center gap-1.5"><HiOutlineTag className="w-4 h-4" /> Tags <span className="text-[#94A3B8] font-normal">(up to 5)</span></span>
          </label>
          <div className="flex flex-wrap gap-2 p-3 border border-[#E2E8F0] rounded-xl bg-white min-h-[48px] focus-within:border-[#2563EB] focus-within:ring-2 focus-within:ring-[#2563EB]/20 transition-all">
            {form.tags.map((tag) => (
              <span key={tag} className="flex items-center gap-1 bg-blue-50 text-[#2563EB] text-xs font-medium px-2.5 py-1 rounded-full">
                #{tag}
                <button type="button" onClick={() => removeTag(tag)} className="hover:text-[#1D4ED8]">
                  <HiXMark className="w-3 h-3" />
                </button>
              </span>
            ))}
            {form.tags.length < 5 && (
              <input
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={addTag}
                placeholder={form.tags.length === 0 ? 'Type a tag and press Enter…' : ''}
                className="flex-1 min-w-[120px] text-sm outline-none text-[#0F172A] placeholder-[#CBD5E1]"
              />
            )}
          </div>
          <p className="text-xs text-[#94A3B8] mt-1">Press Enter or comma to add a tag</p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition-colors"
          >
            {loading && <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />}
            {loading ? 'Publishing…' : 'Publish post'}
          </button>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-5 py-2.5 text-sm font-medium text-[#64748B] border border-[#E2E8F0] rounded-xl hover:bg-[#F8FAFC] transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
