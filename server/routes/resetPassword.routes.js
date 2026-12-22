const express = require("express");
const router = express.Router();
const resetPasswordController = require("../controllers/resetPassword.controller");

router.post("/reset-password-token", resetPasswordController.resetPasswordToken);
router.post("/reset-password", resetPasswordController.resetPassword);

module.exports = router;