const mongoose = require('mongoose');

const tagSchema = new mongoose.Schema({
    tagName: {
        type: String,
        required: true
    },
    tagDescription: {
        type: String,
        required: true
    },
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
        required: true
    }
})

const Tag = mongoose.model('Tag', tagSchema);
module.exports = Tag;