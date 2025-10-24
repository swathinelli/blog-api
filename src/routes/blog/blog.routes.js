const express = require('express');
const router = express.Router();
const blogController = require('../../controllers/blogController');
const authMiddleware = require('../../middleware/authMiddleware');
const Blog = require('../../models/blog.model');
const isEmpty = require('../../utils/is-empty');

const { S3Upload,deleteFile } = require('../../utils/image-upload');

const AWS = require('aws-sdk');
const uuid = require('uuid').v4;
const path = require("path");


const s3 = new AWS.S3();


// Route to create a new blog
router.post("/",authMiddleware, async (req, res) => {
    if(process.env.ADMIN_ROLE!=req.user.role) {
        return res.status(400).json({ message: 'Not Allowed' });
    }
    try {
    // console.log(req.user);
    const updatedBody = {
        ...req.body,
        author: req.user._id.toString(),
    }
    
    // console.log(updatedBody);
    let result = blogController.verifyCreate(updatedBody);
    // console.log(result);
    if (!isEmpty(result.errors)){
     return res.status(400).json({status: 400,data: null,errors: result.errors, message: "Fields required", });  
    }
        const blog = new Blog(result.data);
        await blog.save();
        res.status(201).json(blog);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Route to get all articles
router.get("/", async (req, res) => {
    try {
        const blogs = await Blog.find().populate([
                    { path: "category", model: "blog_category" },
                    { path: "author",select: "name email", model: "user" }
                ]);
        // res.status(200).json(blogs);
        res.json({ status: 200, data: blogs, errors: false, message: "All Blogs" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Route to get a specific blog by ID
router.get("/id/:id", async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id).populate([
                    { path: "category", model: "blog_category" },
                    { path: "author",select: "name email", model: "user" }
                ]);
        if (!blog) {
            return res.status(404).json({ message: 'Blog not found' });
        }
        res.status(200).json(blog);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Route to update an blog by ID
router.put("/update/:id", authMiddleware, async (req, res) => {
    // console.log("1");
    try {
    if(process.env.ADMIN_ROLE!=req.user.role) {
        return res.status(400).json({ message: 'Not allowed' });
    }

    // console.log(req.body);
    let result = blogController.verifyUpdate(req.body);
    // console.log(result);

    if (!isEmpty(result.errors)){
     return res.status(400).json({status: 400,data: null,errors: result.errors, message: "Fields required", });  
    }

        const blog = await Blog.findByIdAndUpdate(req.params.id, result.data, { new: true }).populate([
                    { path: "category", model: "blog_category" },
                    { path: "author",select: "name email", model: "user" }
                ]);
        if (!blog) {
            return res.status(404).json({ message: 'Blog not found' });
        }
        res.status(200).json(blog);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Route to delete an blog by ID
router.delete("/:id", async (req, res) => {
    try {
        const blog = await Blog.findByIdAndDelete(req.params.id);
        if (!blog) {
            return res.status(404).json({ message: 'Blog not found' });
        }
        return  res.status(200).json(blog);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


router.post('/generate-presigned-url', async (req, res) => {
  const { fileName, fileType } = req.body;

  try {
    const uploadURL = await S3Upload(fileName, fileType);
    if (!uploadURL) {
      return res.status(400).json({ error: 'Error generating URL' });
    }
    res.json({ uploadURL });
  } catch (err) {
    res.status(500).json({ error: 'Error generating URL' });
  }
});


router.put('/deleteImage', async (req, res) => {
  const { imageUrl } = req.body;
//   console.log(imageUrl);

  if (!imageUrl) {
    return res.status(400).json({ error: 'Image URL is required' });
  }
  try {
    const objectKey = imageUrl.split('.com/')[1]; // Extract key from URL
    let result = deleteFile(objectKey);
    // console.log(result);
    res.json({ message: 'Image deleted successfully',data:result });
  } catch (error) {
    console.error('Unexpected Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});




module.exports = router;