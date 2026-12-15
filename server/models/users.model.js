const mongoose = require('mongoose');

export const UserRoles = Object.freeze({
    ADMIN: 'admin',
    STUDENT: 'student',
    INSTRUCTOR: 'instructor'
});

const userSchema = new mongoose.Schema({
    userFirstName: {
        type: String,
        required: true,
        trim: true
    },
    userLastName: {
        type: String,
        required: true,
        trim: true
    },
    userEmail: {
        type: String,
        required: true,
        unique: true,
    },
    userPassword: {
        type: String,
        required: true,
    },
    userRoles: {
        type: String,
        enum: [UserRoles.ADMIN, UserRoles.INSTRUCTOR, UserRoles.STUDENT],
        default: UserRoles.STUDENT
    },
    additionalInfo: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "Profile"
    },
    enrolledCourses: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course"
    }],
    userImage: {
        type: String,
        required: true
    },
    userCourseProgress: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "CourseProgress"
    }]
}, {
    timestamps: true
})


const User = mongoose.model('User', userSchema);
module.exports = User;