const Blog = require('../models/Blog');

// GET /api/blogs
const getBlogs = async (req, res) => {
  try {
    const { search, category, page = 1, limit = 9 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const filter = {};

    if (category) filter.category = category;

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } },
        { category: { $regex: search, $options: 'i' } },
      ];
    }

    const [blogs, total] = await Promise.all([
      Blog.find(filter)
        .populate('author', 'fullName username')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),
      Blog.countDocuments(filter),
    ]);

    res.json({ blogs, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
  } catch (err) {
    res.status(500).json({ message: 'Server error fetching blogs' });
  }
};

// GET /api/blogs/my/posts  (protected)
const getMyBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({ author: req.user._id })
      .populate('author', 'fullName username')
      .sort({ createdAt: -1 });

    res.json({ blogs, total: blogs.length });
  } catch (err) {
    res.status(500).json({ message: 'Server error fetching your blogs' });
  }
};

// GET /api/blogs/:id
const getBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate('author', 'fullName username email createdAt');
    if (!blog) return res.status(404).json({ message: 'Blog post not found' });
    res.json({ blog });
  } catch (err) {
    if (err.name === 'CastError') return res.status(404).json({ message: 'Blog post not found' });
    res.status(500).json({ message: 'Server error fetching blog' });
  }
};

// POST /api/blogs  (protected)
const createBlog = async (req, res) => {
  try {
    const { title, content, category, tags, coverImage } = req.body;

    if (!title || !content || !category) {
      return res.status(400).json({ message: 'Title, content, and category are required' });
    }

    const blog = await Blog.create({
      title,
      content,
      category,
      tags: tags || [],
      coverImage: coverImage || '',
      author: req.user._id,
    });

    await blog.populate('author', 'fullName username');

    res.status(201).json({ message: 'Blog post created', blog });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const message = Object.values(err.errors).map((e) => e.message).join(', ');
      return res.status(400).json({ message });
    }
    res.status(500).json({ message: 'Server error creating blog' });
  }
};

// PUT /api/blogs/:id  (protected, owner only)
const updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog post not found' });

    if (blog.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to edit this post' });
    }

    const { title, content, category, tags, coverImage } = req.body;

    blog.title = title ?? blog.title;
    blog.content = content ?? blog.content;
    blog.category = category ?? blog.category;
    blog.tags = tags ?? blog.tags;
    blog.coverImage = coverImage ?? blog.coverImage;

    const updated = await blog.save();
    await updated.populate('author', 'fullName username');

    res.json({ message: 'Blog post updated', blog: updated });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const message = Object.values(err.errors).map((e) => e.message).join(', ');
      return res.status(400).json({ message });
    }
    res.status(500).json({ message: 'Server error updating blog' });
  }
};

// DELETE /api/blogs/:id  (protected, owner only)
const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog post not found' });

    if (blog.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this post' });
    }

    await blog.deleteOne();
    res.json({ message: 'Blog post deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error deleting blog' });
  }
};

// POST /api/blogs/:id/like  (protected)
const likeBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog post not found' });

    const userId = req.user._id;
    const alreadyLiked = blog.likes.some((id) => id.toString() === userId.toString());

    if (alreadyLiked) {
      blog.likes = blog.likes.filter((id) => id.toString() !== userId.toString());
    } else {
      blog.likes.push(userId);
    }

    await blog.save();
    res.json({ likes: blog.likes, liked: !alreadyLiked });
  } catch (err) {
    res.status(500).json({ message: 'Server error toggling like' });
  }
};

module.exports = { getBlogs, getMyBlogs, getBlog, createBlog, updateBlog, deleteBlog, likeBlog };
