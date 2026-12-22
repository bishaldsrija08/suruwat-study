const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controllers");


router.post("/login", authController.login);
router.post("/register", authController.signUp);
router.post("/send-otp", authController.sendOtp);

module.exports = router;