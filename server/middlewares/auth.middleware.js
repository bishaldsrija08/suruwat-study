const jwt = require('jsonwebtoken');
require('dotenv').config();
const User = require('../models/user.model');

// auth
exports.isAuthenticated = async (req, res, next) => {
    try {
        const token = req.cookies.token || req.body.token || req.headers("Authorization").replace("Bearer ", "");

        if (!token) {
            return res.status(401).json({ message: "Unauthorized, success: false" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Invalid token, success: false" });
    }
}

// isStudent

// isInstructor

// isAdmin