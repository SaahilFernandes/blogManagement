const multer = require('multer');
const path = require('path');

// Set up storage for uploaded files
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        // Create a unique filename to avoid overwriting
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

// Create the multer instance
const upload = multer({ storage: storage });

module.exports = upload;