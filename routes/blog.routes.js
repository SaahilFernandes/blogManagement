const express = require('express');
const router = express.Router();
const blogController = require('../controllers/blog.controller');
const upload = require('../middlewares/upload');
const validateBlog = require('../middlewares/validateBlog');

// Blog Routes (/blogs)
router.post('/create', upload.single('image'), validateBlog, blogController.createBlog);
router.get('/', blogController.getAllBlogs);
router.get('/:id', blogController.getBlogById);
router.put('/:id', blogController.updateBlog);
router.delete('/:id', blogController.deleteBlog);

// Image Route
router.get('/images/:filename', blogController.getBlogImage);

module.exports = router;