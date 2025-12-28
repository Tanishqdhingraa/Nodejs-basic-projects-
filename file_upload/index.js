const express = require('express'); // Import express framework
const port = 8001; // Server port
const path = require('path'); // Helps with file/directory paths
const multer = require('multer'); // For handling file uploads

// Configure how files will be stored
const storage = multer.diskStorage({
    destination: function (req, file, cb) { 
        // 'file' here is the uploaded file info, not 'res'
        cb(null, "./uploads"); // Store in "uploads" folder
    },
    filename: function (req, file, cb) {
        // Naming file: current timestamp + original name
        cb(null, `${Date.now()}-${file.originalname}`);
    },
});

const upload = multer({ storage }); // Multer middleware with our storage config

const app = express(); // Create express app

// Setup EJS as template engine
app.set("view engine", "ejs"); 
app.set("views", path.resolve("./views")); // Path to views folder

app.use(express.urlencoded({ extended: false })); // Parse form data (not JSON)

// Show homepage (GET request)
app.get("/", (req, res) => {
    res.render("homepage"); // Render homepage.ejs
});

// Handle file upload (POST request)
app.post("/upload", upload.single('uploaded_file'), (req, res) => {
    console.log(req.body); // Form fields
    console.log(req.file); // Uploaded file info
    res.redirect("/"); // Redirect to homepage after upload
});

// Start server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
