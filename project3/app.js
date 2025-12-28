require("dotenv").config();


const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const userRoute = require('./routes/user');
const { checkforAuthenticationCookie } = require("./middlewares/authentication");
const cookieParser = require('cookie-parser');
const Blog = require("./models/blog");
const blogRoute = require("./routes/blog");
const blog = require("./models/blog")


// Function to connect MongoDB
function connectmongodb(url) {
    return mongoose.connect(url);
}

// console.log("my name is ",process.env.myname);

const app = express();
const PORT = process.env.PORT || 8001;


app.use("/uploads", express.static("public/uploads"));

app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(checkforAuthenticationCookie("token"));

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

// CONNECT TO MONGO
connectmongodb(process.env.MONGO_URL)
  .then(() => console.log("MongoDB connected ok"))
  .catch((err) => console.error("MongoDB connection failed:", err));

// Routes
app.get("/", async (req, res) => {
  try {
    const blogs = await Blog.find({}).sort({ createdAt: -1 }); // fetch f        rom MongoDB
    res.render("home", {
      user: req.user || null,
      blogs: blogs || []   // ✅ always pass blogs
    });
  } catch (err) {
    console.error(err);
    res.render("home", {
      user: req.user || null,
      blogs: []            // fallback, prevents crash
    });
  }
});

app.get("/", async (req, res) => {
  try {
    const blogs = await Blog.find({}).populate("createdBy"); // get all blogs
    res.render("home", { user: req.user, blogs });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error loading homepage");
  }
});  


app.use('/user', userRoute);
app.use('/blog', blogRoute);


app.listen(PORT, () => console.log(`Server is running at port ${PORT}  Everything is perfect `));
