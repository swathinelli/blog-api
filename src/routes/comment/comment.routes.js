const express = require('express');
const authMiddleware = require('../../middleware/authMiddleware');
const commentController = require('../../controllers/commentController');
const Comment = require('../../models/comment.model');
const router = express.Router();

// Route to add a comment
router.post('/:articleId/comments', authMiddleware,async (req, res) => {
        try {
            const { articleId, userId, content } = req.body;
            const newComment = new Comment({ articleId, userId, content });
            await newComment.save();
            res.status(201).json(newComment);
        } catch (error) {
            res.status(500).json({ message: 'Error adding comment', error });
        }
    }
);

// Route to delete a comment
router.delete('/comments/:commentId', authMiddleware,async (req, res) => {
    try {
        const { commentId } = req.params;
        await Comment.findByIdAndDelete(commentId);
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ message: 'Error deleting comment', error });
    }
});

// Route to get comments for an article
router.get('/:articleId/comments', async (req, res) => {
    try {
        const { articleId } = req.params;
        const comments = await Comment.find({ articleId }).populate('userId', 'username');
        res.status(200).json(comments);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching comments', error });
    }
});

module.exports = router;