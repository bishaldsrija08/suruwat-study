const mongoose = require('mongoose');


const ratingAndReviewSchema = new mongoose.Schema({
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    courseId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
        required: true
    },
    rating:{
        type: Number,
        required: true
    },
    review:{
        type: String,
        required: true
    }
});


const RatingAndReview = mongoose.model('RatingAndReview', ratingAndReviewSchema);
module.exports = RatingAndReview;