const mongoose = require('mongoose');
const { mailSender } = require('../utils/mailSender');

const otpSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true
    },
    otp: {
        type: String,
        required: true
    }
}, {
    timestamps: true,
    expires: 300 // Set the expiration time to 5 minutes (300 seconds)
})


// Function to send verification email before saving the OTP document
async function sendVerificationEmail(email, otp) {
    try {
        const mailResponse = await mailSender(email, "Verification Email", `Your OTP is: ${otp}`);
        console.log("Verification email sent:", mailResponse);
    } catch (error) {
        console.error("Error occurred while sending verification email:", error);

    }
}

otpSchema.pre("save", async function (next) {
    await sendVerificationEmail(this.email, this.otp);
    next();
})


const Otp = mongoose.model('Otp', otpSchema);
module.exports = Otp;