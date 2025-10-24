const mongoose = require('mongoose');

const interviewExperienceSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    companyName: {
        type: String,
        required: true
    },
    position: {
        type: String,
        required: true
    },
    experience: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    }
});

const InterviewExperience = mongoose.model('InterviewExperience', interviewExperienceSchema);

module.exports = InterviewExperience;