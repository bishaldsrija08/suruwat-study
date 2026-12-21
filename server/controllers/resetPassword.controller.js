const User = require('../models/users.model');
const mailSender = require('../utils/mailSender');
const bcrypt = require('bcryptjs');

// reset password token
exports.resetPasswordToken = async (req, res) => {
    // get email from request body
    const { email } = req.body;
    if (!email) {
        return res.status(400).json({ message: "Email is required, success: false" });
    }
    // check if user exists
    const user = await User.findOne({ email });
    if (!user) {
        return res.status(404).json({ message: "User not found, success: false" });
    }
    // generate a random token
    const token = crypto.randomUUID();
    const url = `http://localhost:3000/reset-password/${token}`;

    // update the user with the token and expiration time
    await User.findByIdAndUpdate(user._id, {
        token: token,
        resetPasswordExpires: Date.now() + 300000 // 5 minutes
    }, { new: true });

    // send the token to the user's email
    const subject = "Reset Password Link";
    const text = `Click on the link to reset your password: ${url}. This link will expire in 5 minutes.`;
    await mailSender(email, subject, text);

    // send response
    res.status(200).json({ message: "Reset password link sent to your email, success: true" });
}

// reset password
exports.resetPassword = async (req, res) => {
    // get token and new password from request body
    const { newPassword, newConfirmPassword, token } = req.body;
    if (!newPassword || !newConfirmPassword || !token) {
        return res.status(400).json({ message: "Token and new password are required, success: false" });
    }
    if (newPassword !== newConfirmPassword) {
        return res.status(400).json({ message: "New password and confirm password do not match, success: false" });
    }

    const user = await User.findOne({ token: token, resetPasswordExpires: { $gt: Date.now() } });
    if (!user) {
        return res.status(400).json({ message: "Invalid or expired token, success: false" });
    }

    // hash the new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // update the user's password and clear the token and expiration time
    await User.findByIdAndUpdate(user._id, {
        userPassword: hashedPassword,
        token: undefined,
        resetPasswordExpires: undefined
    }, { new: true });

    // send response
    res.status(200).json({ message: "Password reset successfully, success: true" });
}