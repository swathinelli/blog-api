const mongoose = require('mongoose');

const likeSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    articleId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Article'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Like = mongoose.model('Like', likeSchema);

module.exports = Like;