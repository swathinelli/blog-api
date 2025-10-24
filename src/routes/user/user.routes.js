const express = require('express');
const userController = require('./../../controllers/userController');
const authMiddleware = require('./../../middleware/authMiddleware');
const User = require('./../../models/user.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const isEmpty = require('../../utils/is-empty');

const router = express.Router();

router.post('/register', async (req, res) => {
    let data = req.body;
    try {
     let result = userController.verifyCreate(req.body);
    if (!result.data) {
        return res.status(400).json({ message: 'Validation error', errors: result.error });
    }
   // Check if user already exists
    const existingUser = await User.findOne({ email:data.email });
    if (existingUser) {
        return res.status(400).json({ message: 'User already exists' });
    }
    result.data.password = bcrypt.hashSync(data.password, bcrypt.genSaltSync(10));
    result.data.role = process.env.ADMIN_ROLE;
    result.data.active = false;
    user = new User(result.data);
    user = (await user.save()).toObject();
    delete user.password;
    let token = jwt.sign({ user: user._id }, process.env.JWT_SECRET);
    res.status(200).json( { token, user: user }, false, "User registered successfully");
    } catch (error) {
        res.status(500).json({ message: 'Error registering user', error });
    }
});
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: 'User Does not Exits ' });
        }
        const isMatch = bcrypt.compareSync(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
      
        user.password = undefined; // Ensure password is not sent in response
        delete user.password;
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
        user.token = token; // Add token to user object
        res.status(200).json({token,user:user , message: 'Login Success'} );
    } catch (error) {
        res.status(500).json({ message: 'Error logging in', error });
    }
});


// Route to create a new user
router.post("/add-user", authMiddleware, async (req, res) => {
    if(process.env.ADMIN_ROLE!=req.user.role) {
        return res.status(400).json({ message: 'User not allowed to add a new user' });
    }
    try {
    const updatedBody = {
        ...req.body,
        createdBy: req.user._id.toString(),
    }
    

    let result = userController.verifyCreateAdmin(updatedBody);
        result.data.password = bcrypt.hashSync(updatedBody.password, bcrypt.genSaltSync(10));

     console.log(result);
     console.log(!isEmpty(result.error));

    if (!isEmpty(result.error)){
     return res.status(400).json({status: 400,data: null,errors: result.error, message: "Fields required", });  
    }
        const user = new User(result.data);
        await user.save();
        res.status(201).json(user);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Route to get all articles
router.get("/", async (req, res) => {
    try {
        const blogs = await User.find().populate([
                    { path: "category", model: "blog_category" },
                    { path: "author",select: "name email", model: "user" }
                ]);
        // res.status(200).json(blogs);
        res.json({ status: 200, data: blogs, errors: false, message: "All Blogs" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Route to get a specific user by ID
router.get("/id/:id", async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Route to update an user by ID
router.put("/update-user/:id", authMiddleware, async (req, res) => {
    // console.log("1");
    try {
    if(process.env.ADMIN_ROLE!=req.user.role) {
        return res.status(400).json({ message: 'Not allowed' });
    }

    // console.log(req.body);
    let result = userController.verifyUpdateAdmin(req.body);
    // console.log(result);

    if (!isEmpty(result.error)){
     return res.status(400).json({status: 400,data: null,errors: result.error, message: "Fields required", });  
    }

        const user = await User.findByIdAndUpdate(req.params.id, result.data, { new: true }).populate([
                    { path: "role",select: "name", model: "user_role" },
                    { path: "createdBy",select: "name email mobile_number", model: "user" },
                ]);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Route to delete an user by ID
router.delete("/:id", authMiddleware, async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        return  res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});





module.exports = router;