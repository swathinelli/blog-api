const express = require('express');
const router = express.Router();
const userRoutes = require('./user/user.routes');
const blogRoutes = require('./blog/blog.routes');
const userRoleRoutes = require('./user/userRole.routes');
const commentRoutes = require('./comment/comment.routes');
const categoryRoutes = require('./category/category.routes');
const authMiddleware = require('../middleware/authMiddleware');

/** GET /health-check - Check service health */

router.get('/health-check', (req, res) =>
    res.send('OK')
);


router.use('/users', userRoutes);
router.use('/user-role', userRoleRoutes);
router.use('/blog', blogRoutes);
router.use('/comments', commentRoutes);
router.use('/category', categoryRoutes);

module.exports = router;