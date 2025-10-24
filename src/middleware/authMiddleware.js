const jwt = require('jsonwebtoken');
const User = require('../models/user.model'); // Adjust the path as necessary

const authMiddleware = async (req, res, next) => {
    try {
        console.log(req.header('token'));
        const token = req.header('token');
        
        if (!token) {
            return res.status(401).send({ error: 'Please authenticate.' });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id);
        if (!user) {
            return res.status(401).send({ error: 'Please authenticate.' });
        }

        req.user = user;
        next();
    } catch (error) {
        res.status(401).send({ error: 'Please authenticate.' });
    }
};

module.exports = authMiddleware;