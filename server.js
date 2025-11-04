const express = require('express');
const blogRoutes = require('./routes/blog.routes');
const logger = require('./middlewares/logger');

const app = express();
const PORT = process.env.PORT || 3000;

// --- Middlewares ---
// Inbuilt middlewares
app.use(express.json()); // To parse JSON bodies
app.use(express.urlencoded({ extended: true })); // To parse URL-encoded bodies

// Custom logger middleware (Bonus)
app.use(logger);

// --- Routes ---
app.get('/', (req, res) => {
    res.send('<h1>Welcome to the Blog Management API</h1>');
});

app.use('/blogs', blogRoutes); // Mount the blog routes

// --- Start the Server ---
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});