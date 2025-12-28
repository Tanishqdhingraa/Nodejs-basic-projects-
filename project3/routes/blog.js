const { Router } = require("express");
const User = require("../models/user");
const Blog = require("../models/blog");
const Comment = require("../models/comment");
const multer = require("multer");
const path = require("path");

const router = Router();

// Multer config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.resolve("./public/uploads"));
  },
  filename: function (req, file, cb) {
    const fileName = `${Date.now()}-${file.originalname}`;
    cb(null, fileName);
  },
});
const upload = multer({ storage });

/**
 * @route GET /blog/add-new
 */
router.get("/add-new", (req, res) => {
  return res.render("addblog", { user: req.user });
});

/**
 * @route POST /blog/
 */
router.post("/", upload.single("coverImage"), async (req, res) => {
  try {
    const { title, body } = req.body;

    const newBlog = await Blog.create({
      title,
      body,
      createdBy: req.user._id,
      coverImageURL: `/uploads/${req.file.filename}`,
    });

    return res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error creating blog");
  }
});

/**
 * @route GET /blog/:id
 */
router.get("/:id", async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate("createdBy");
    if (!blog) return res.status(404).send("Blog not found");

    // ✅ Load comments for this blog
    const comments = await Comment.find({ blogId: req.params.id }).populate("createdBy");

    return res.render("blogDetail", {
      user: req.user,
      blog,
      comments,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error loading blog");
  }
});

/**
 * @route POST /blog/comment/:blogId
 */
router.post("/comment/:blogId", async (req, res) => {
  try {
    await Comment.create({
      content: req.body.content, // ✅ fixed
      blogId: req.params.blogId,
      createdBy: req.user._id,
    });

    return res.redirect(`/blog/${req.params.blogId}`);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error posting comment");
  }
});

module.exports = router;
