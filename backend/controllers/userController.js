const User = require('../models/User');
const Blog = require('../models/Blog');

// GET /api/users/profile  (protected)
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });

    const blogCount = await Blog.countDocuments({ author: user._id });

    res.json({ user, blogCount });
  } catch (err) {
    res.status(500).json({ message: 'Server error fetching profile' });
  }
};

module.exports = { getProfile };
