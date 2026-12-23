const Course = require("../models/course.model");
const Tag = require("../models/tags.model");
const User = require("../models/user.model");
const { uploadImageToCloudinary } = require("../utils/imageUploader");

// Create course
exports.createCourse = async (req, res) => {
    const { courseName, courseDescription, whatYouWillLearn, coursePrice, courseTag } = req.body;

    const { courseImage } = req.files;
    if (!courseName || !courseDescription || !whatYouWillLearn || !coursePrice || !courseTag || !courseImage) {
        return res.status(400).json({ message: "Please fill all the fields", success: false });
    }

    // Check if instructor exists
    const userId = req.user.id;
    const instructorExists = await User.findById(userId);
    if (!instructorExists) {
        return res.status(404).json({ message: "Instructor not found", success: false });
    }

    // Check if course already exists
    const courseExists = await Course.findOne({ courseName });
    if (courseExists) {
        return res.status(400).json({ message: "Course already exists", success: false });
    }

    // Check if Tag exists
    const tagExists = await Tag.findById(courseTag);
    if (!tagExists) {
        return res.status(404).json({ message: "Tag not found", success: false });
    }

    // upload course image to cloudinary
    const uploadDetails = await uploadImageToCloudinary(courseImage, process.env.FOLDER_NAME, 500, 80);

    const course = await Course.create({
        courseName,
        courseDescription,
        instructorId: instructorExists._id,
        whatYouWillLearn,
        coursePrice,
        courseTag: tagExists._id,
        courseThumbnail: uploadDetails.secure_url
    });

    // Add the new course to the user schema of instructor
    await User.findByIdAndUpdate(instructorExists._id, { $push: { enrolledCourses: course._id } }, { new: true });

    // Add the new course to the tag schema of tag
    await Tag.findByIdAndUpdate(tagExists._id, { $push: { courseId: course._id } }, { new: true });

    return res.status(201).json({ message: "Course created successfully", success: true, data: course });

}

// Get all courses
exports.getAllCourses = async (req, res) => {
    const courses = await Course.find({}, { courseName: true, courseDescription: true, coursePrice: true, courseThumbnail: true }).populate("instructorId").exec();
    if (courses.length === 0) {
        return res.status(404).json({ message: "No courses found", success: false });
    }

    return res.status(200).json({ message: "All courses fetched successfully", success: true, data: courses });
}


// Get course by ID
exports.getCourseById = async (req, res) => {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ message: "Please provide course ID", success: false });
    }

    const course = await Course.findById(id);
    if (!course) {
        return res.status(404).json({ message: "Course not found", success: false });
    }
    return res.status(200).json({ message: "Course fetched successfully", success: true, data: course });
}


// Update course by ID


// Delete course by ID

exports.deleteCourseById = async (req, res) => {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ message: "Please provide course ID", success: false });
    }

    const course = await Course.findById(id);
    if (!course) {
        return res.status(404).json({ message: "Course not found", success: false });
    }
    await Course.findByIdAndDelete(id);
    return res.status(200).json({ message: "Course deleted successfully", success: true });
}