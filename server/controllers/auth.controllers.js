const Otp = require("../models/otp.model");
const User = require("../models/users.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const otpGenerator = require("otp-generator")
const Profile = require("../models/profile.model");

// sendOTP
exports.sendOtp = async (req, res) => {
    const { userEmail } = req.body;

    const isUserExist = await User.findOne({ userEmail });
    if (isUserExist) {
        return res.status(404).json({ message: "User already exists, success: false" });
    }

    var otp = otpGenerator.generate(6, {
        upperCaseAlphabets: false,
        lowerCaseAlphabets: false,
        specialChars: false
    })

    const result = await Otp.findOne({ otp: otp });
    while (result) {
        otp = otpGenerator.generate(6, {
            upperCaseAlphabets: false,
            lowerCaseAlphabets: false,
            specialChars: false
        })
        result = await Otp.findOne({ otp: otp });
    }
    await Otp.create({ email: userEmail, otp: otp });
    return res.status(200).json({ message: "OTP sent successfully, success: true" });
}

// Sign up
exports.signUp = async (req, res) => {
    const { userFirstName, userLastName, userEmail, userPassword, userConfirmPassword, userImage, otp, userRole } = req.body;
    if (!userFirstName || !userLastName || !userEmail || !userPassword || !userConfirmPassword || !userImage || !otp) {
        return res.status(400).json({ message: "All fields are required, success: false" });
    }

    if (userPassword !== userConfirmPassword) {
        return res.status(400).json({ message: "Passwords do not match, success: false" });
    }

    const isUserExist = await User.findOne({ userEmail });
    if (isUserExist) {
        return res.status(404).json({ message: "User already exists, success: false" });
    }

    const recentOtp = await Otp.find({ email: userEmail }).sort({ createdAt: -1 }).limit(1);
    if (recentOtp.length == 0 || recentOtp[0].otp !== otp) {
        return res.status(400).json({ message: "Invalid OTP or expired, success: false" });
    }

    const additionalInfo = await Profile.create({
        gender: null,
        dateOfBirth: null,
        about: null,
        contactNumber: null
    }); // Create an empty profile document

    const hashedPassword = await bcrypt.hash(userPassword, 10);
    await User.create({
        userFirstName,
        userLastName,
        userEmail,
        userPassword: hashedPassword,
        userImage,
        userRoles: userRole || "student",
        additionalInfo: additionalInfo._id,
        userImage: `https://api.dicebear.com/5.x/initials/svg?seed=${userFirstName}${userLastName}`

    });

    res.status(201).json({ message: "User registered successfully, success: true" });
}

// Login
exports.login = async (req, res) => {
    const { userEmail, userPassword } = req.body;

    if (!userEmail || !userPassword) {
        return res.status(400).json({ message: "Email and password are required, success: false" });
    }

    const user = await User.findOne({ userEmail });
    if (!user) {
        return res.status(404).json({ message: "User not found, success: false" });
    }

    const isMatch = await bcrypt.compare(userPassword, user.userPassword);
    if (!isMatch) {
        return res.status(400).json({ message: "Invalid password, success: false" });
    }

    const payload = {
        userId: user._id,
        userEmail: user.userEmail,
        userRoles: user.userRoles
    }

    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "30d" });
    user.userPassword = undefined; // Remove password from the user object before sending the response
    user.token = token; // Add the token to the user object

    const options = {
        expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // Set the cookie to expire in 30 days
        httpOnly: true, // Make the cookie accessible only through HTTP(S) requests
    };

    res.cookie("token", token, options).status(200).json({ message: "Login successful, success: true", user, token, });
}

// Change password
exports.changePassword = async (req, res) => {
    const { userEmail, oldPassword, newPassword, confirmNewPassword } = req.body;
    if (!userEmail || !oldPassword || !newPassword || !confirmNewPassword) {
        return res.status(400).json({ message: "All fields are required, success: false" });
    }

    if (newPassword !== confirmNewPassword) {
        return res.status(400).json({ message: "New passwords do not match, success: false" });
    }

    const user = await User.findOne({ userEmail });
    if (!user) {
        return res.status(404).json({ message: "User not found, success: false" });
    }

    const isMatch = await bcrypt.compare(oldPassword, user.userPassword);
    if (!isMatch) {
        return res.status(400).json({ message: "Invalid old password, success: false" });
    }
 
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.userPassword = hashedPassword;
    await user.save();

    // send mail to user about password change
    await sendMail(userEmail, "Password Changed", "Your password has been changed successfully. If you did not initiate this change, please contact support immediately.");

    res.status(200).json({ message: "Password changed successfully, success: true" });
}