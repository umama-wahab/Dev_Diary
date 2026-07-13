const express = require('express');
const router = express.Router();
const {
  getBlogs, getMyBlogs, getBlog,
  createBlog, updateBlog, deleteBlog, likeBlog,
} = require('../controllers/blogController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', getBlogs);
router.get('/my/posts', protect, getMyBlogs);
router.get('/:id', getBlog);
router.post('/', protect, createBlog);
router.put('/:id', protect, updateBlog);
router.delete('/:id', protect, deleteBlog);
router.post('/:id/like', protect, likeBlog);

module.exports = router;
