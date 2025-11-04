const validateBlog = (req, res, next) => {
    const { title, content } = req.body;

    if (!title || !content || title.trim() === '' || content.trim() === '') {
        return res.status(400).json({ message: 'Bad Request: Title and content are required fields.' });
    }

    next();
};

module.exports = validateBlog;