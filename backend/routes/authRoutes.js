const express = require("express");

const router = express.Router();

const {
    registerUser,
    loginUser,
    getMe
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

// User Registration
router.post("/register", registerUser);

// User Login
router.post("/login", loginUser);

// Get Logged-in User
router.get("/me", protect, getMe);

module.exports = router;