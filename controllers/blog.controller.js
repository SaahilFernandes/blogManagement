const Blog = require('../models/blog.model');
const path = require('path');
const fs = require('fs');

/**
 * 1. Create a new blog post
 * Handles POST requests to create a blog.
 * Expects 'title' and 'content' in the request body.
 * Optionally handles a file upload with the field name 'image'.
 */
exports.createBlog = (req, res) => {
    // Extract title and content from the request body
    const { title, content } = req.body;
    
    // Check if a file was uploaded by multer. If so, save its path.
    const image = req.file ? req.file.path : null;

    // Call the model's create function with the new blog data
    const newBlog = Blog.create({ title, content, image });
    
    // Send a 201 Created status and the new blog object as JSON
    res.status(201).json(newBlog);
};

/**
 * 2. Get all blog posts
 * Handles GET requests to fetch all blogs.
 * Includes bonus functionality for searching by title and pagination.
 */
exports.getAllBlogs = (req, res) => {
    // First, get all blogs from the model
    let blogs = Blog.findAll();

    // Extract query parameters for searching and pagination
    // Provide default values if they are not specified in the URL
    const { title, page = 1, limit = 5 } = req.query;

    // Bonus Task: Search functionality
    if (title) {
        // Filter the blogs array to only include blogs whose title contains the search query (case-insensitive)
        blogs = blogs.filter(b => b.title.toLowerCase().includes(title.toLowerCase()));
    }

    // Bonus Task: Pagination functionality
    const pageInt = parseInt(page);
    const limitInt = parseInt(limit);
    const startIndex = (pageInt - 1) * limitInt;
    const endIndex = pageInt * limitInt;
    
    // Slice the array to get only the items for the current page
    const paginatedBlogs = blogs.slice(startIndex, endIndex);

    // Send a successful response with pagination metadata
    res.status(200).json({
        page: pageInt,
        limit: limitInt,
        totalPages: Math.ceil(blogs.length / limitInt),
        totalItems: blogs.length,
        data: paginatedBlogs
    });
};

/**
 * 3. Get a single blog post by its ID
 * Handles GET requests for a specific blog.
 */
exports.getBlogById = (req, res) => {
    // Get the blog ID from the URL parameters and parse it to an integer
    const blogId = parseInt(req.params.id);
    
    // Find the blog using the model
    const blog = Blog.findById(blogId);
    
    // If no blog is found, return a 404 Not Found error
    if (!blog) {
        return res.status(404).json({ message: 'Blog not found' });
    }
    
    // If the blog is found, send it in the response
    res.status(200).json(blog);
};

/**
 * 4. Update an existing blog post
 * Handles PUT requests to update a blog.
 */
exports.updateBlog = (req, res) => {
    const blogId = parseInt(req.params.id);
    
    // Call the model's update function with the ID and the new data from the request body
    const updatedBlog = Blog.update(blogId, req.body);
    
    // If the model returns null, the blog was not found
    if (!updatedBlog) {
        return res.status(404).json({ message: 'Blog not found' });
    }
    
    // Send the updated blog object in the response
    res.status(200).json(updatedBlog);
};

/**
 * 5. Delete a blog post
 * Handles DELETE requests to remove a blog.
 */
exports.deleteBlog = (req, res) => {
    const blogId = parseInt(req.params.id);

    // Call the model's remove function
    const deletedBlog = Blog.remove(blogId);
    
    // If the model returns null, the blog was not found
    if (!deletedBlog) {
        return res.status(404).json({ message: 'Blog not found' });
    }
    
    // Send a success message
    res.status(200).json({ message: 'Blog deleted successfully' });
};

/**
 * 6. Serve a blog's image file
 * Handles GET requests for an image file associated with a blog.
 */
exports.getBlogImage = (req, res) => {
    // Get the filename from the URL parameters
    const { filename } = req.params;
    
    // Construct the absolute path to the image file
    const imagePath = path.join(__dirname, '..', 'uploads', filename);

    // Check if the file actually exists at the constructed path
    if (fs.existsSync(imagePath)) {
        // If it exists, send the file as the response
        res.sendFile(imagePath);
    } else {
        // If it does not exist, return a 404 Not Found error
        res.status(404).json({ message: 'Image not found' });
    }
};