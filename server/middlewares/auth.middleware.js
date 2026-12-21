const jwt = require('jsonwebtoken');
require('dotenv').config();
const User = require('../models/users.model');
const { UserRoles } = require('../models/users.model');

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
exports.isStudent = async (req, res, next) => {
    try {
        if (req.user.userRoles !== UserRoles.STUDENT) {
            return res.status(403).json({ message: "Access denied, success: false" });
        }
        next();
    } catch (error) {
        return res.status(500).json({ message: "Internal server error, success: false" });
    }
}

// isInstructor
exports.isInstructor = async (req, res, next) => {
    try {
        if (req.user.userRoles !== UserRoles.INSTRUCTOR) {
            return res.status(403).json({ message: "Access denied, success: false" });
        }
        next();
    } catch (error) {
        return res.status(500).json({ message: "Internal server error, success: false" });
    }
}

// isAdmin
exports.isAdmin = async (req, res, next) => {
    try {
        if (req.user.userRoles !== UserRoles.ADMIN) {
            return res.status(403).json({ message: "Access denied, success: false" });
        }
        next();
    } catch (error) {
        return res.status(500).json({ message: "Internal server error, success: false" });
    }
}