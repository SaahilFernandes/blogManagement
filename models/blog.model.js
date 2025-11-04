const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'db.json');

// Helper function to read the database
const readDB = () => {
    try {
        const data = fs.readFileSync(dbPath, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        console.error("Error reading database:", error);
        return { blogs: [] }; // Return a default structure on error
    }
};

// Helper function to write to the database
const writeDB = (data) => {
    try {
        fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
    } catch (error) {
        console.error("Error writing to database:", error);
    }
};

const Blog = {
    findAll: () => {
        return readDB().blogs;
    },

    findById: (id) => {
        const blogs = readDB().blogs;
        return blogs.find(b => b.id === id);
    },

    create: (blogData) => {
        const db = readDB();
        const newId = db.blogs.length > 0 ? Math.max(...db.blogs.map(b => b.id)) + 1 : 1;
        const newBlog = { id: newId, ...blogData };
        db.blogs.push(newBlog);
        writeDB(db);
        return newBlog;
    },

    update: (id, updateData) => {
        const db = readDB();
        const blogIndex = db.blogs.findIndex(b => b.id === id);
        if (blogIndex === -1) {
            return null;
        }
        const updatedBlog = { ...db.blogs[blogIndex], ...updateData };
        db.blogs[blogIndex] = updatedBlog;
        writeDB(db);
        return updatedBlog;
    },

    remove: (id) => {
        const db = readDB();
        const blogIndex = db.blogs.findIndex(b => b.id === id);
        if (blogIndex === -1) {
            return null;
        }
        const [deletedBlog] = db.blogs.splice(blogIndex, 1);
        writeDB(db);
        return deletedBlog;
    }
};

module.exports = Blog;