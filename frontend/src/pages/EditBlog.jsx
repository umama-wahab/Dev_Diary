import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { blogAPI } from '../services/api';
import toast from 'react-hot-toast';
import { HiOutlinePhoto, HiOutlineTag, HiXMark } from 'react-icons/hi2';

const CATEGORIES = ['Technology', 'Programming', 'Design', 'Business', 'Education', 'Lifestyle'];

export default function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', category: '', coverImage: '', content: '', tags: [] });
  const [tagInput, setTagInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    blogAPI.getOne(id)
      .then((res) => {
        const b = res.data.blog || res.data;
        setForm({ title: b.title || '', category: b.category || '', coverImage: b.coverImage || '', content: b.content || '', tags: b.tags || [] });
      })
      .catch(() => { toast.error('Post not found'); navigate('/manage'); })
      .finally(() => setFetching(false));
  }, [id]);

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Title is required';
    if (!form.category) e.category = 'Select a category';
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
  const set = (key) => (e) => { setForm((f) => ({ ...f, [key]: e.target.value })); setErrors((er) => ({ ...er, [key]: '' })); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await blogAPI.update(id, form);
      toast.success('Post updated!');
      navigate(`/blogs/${id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-[#2563EB] border-t-transparent rounded-full animate-spin" />
    </div>
  );

  const wordCount = form.content.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#0F172A]">Edit post</h1>
        <p className="text-[#64748B] text-sm mt-1">Make changes, then save to update.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-[#0F172A] mb-1.5">Post title *</label>
          <input value={form.title} onChange={set('title')} maxLength={120} className={`w-full px-4 py-3 border rounded-xl text-base font-semibold placeholder-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition-all ${errors.title ? 'border-[#EF4444]' : 'border-[#E2E8F0] focus:border-[#2563EB]'}`} />
          {errors.title && <p className="text-xs text-[#EF4444] mt-1">{errors.title}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-[#0F172A] mb-1.5">Category *</label>
          <select value={form.category} onChange={set('category')} className={`w-full px-4 py-2.5 border rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 ${errors.category ? 'border-[#EF4444]' : 'border-[#E2E8F0] focus:border-[#2563EB]'}`}>
            <option value="">Select a category</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {errors.category && <p className="text-xs text-[#EF4444] mt-1">{errors.category}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-[#0F172A] mb-1.5"><span className="flex items-center gap-1.5"><HiOutlinePhoto className="w-4 h-4" /> Cover image URL</span></label>
          <input value={form.coverImage} onChange={set('coverImage')} placeholder="https://..." className="w-full px-4 py-2.5 border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 transition-all" />
          {form.coverImage && (
            <div className="mt-2 rounded-xl overflow-hidden h-40 border border-[#E2E8F0]">
              <img src={form.coverImage} alt="Preview" className="w-full h-full object-cover" onError={(e) => e.target.style.display='none'} />
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-[#0F172A] mb-1.5">Content *</label>
          <textarea value={form.content} onChange={set('content')} rows={18} className={`w-full px-4 py-3 border rounded-xl text-sm leading-relaxed resize-y font-mono focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition-all ${errors.content ? 'border-[#EF4444]' : 'border-[#E2E8F0] focus:border-[#2563EB]'}`} />
          <div className="flex justify-between mt-1">
            {errors.content ? <p className="text-xs text-[#EF4444]">{errors.content}</p> : <span />}
            <p className="text-xs text-[#94A3B8]">{wordCount} words</p>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#0F172A] mb-1.5"><span className="flex items-center gap-1.5"><HiOutlineTag className="w-4 h-4" /> Tags</span></label>
          <div className="flex flex-wrap gap-2 p-3 border border-[#E2E8F0] rounded-xl bg-white min-h-[48px] focus-within:border-[#2563EB] focus-within:ring-2 focus-within:ring-[#2563EB]/20 transition-all">
            {form.tags.map((tag) => (
              <span key={tag} className="flex items-center gap-1 bg-blue-50 text-[#2563EB] text-xs font-medium px-2.5 py-1 rounded-full">
                #{tag}
                <button type="button" onClick={() => removeTag(tag)}><HiXMark className="w-3 h-3" /></button>
              </span>
            ))}
            {form.tags.length < 5 && (
              <input value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={addTag} placeholder={form.tags.length === 0 ? 'Add tags…' : ''} className="flex-1 min-w-[120px] text-sm outline-none" />
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button type="submit" disabled={loading} className="flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition-colors">
            {loading && <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />}
            {loading ? 'Saving…' : 'Save changes'}
          </button>
          <button type="button" onClick={() => navigate(`/blogs/${id}`)} className="px-5 py-2.5 text-sm font-medium text-[#64748B] border border-[#E2E8F0] rounded-xl hover:bg-[#F8FAFC] transition-colors">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
