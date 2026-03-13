const express = require('express');
const { registerUser, loginUser, getUserProfile } = require('../controllers/auth.controller');
const { protect } = require('../middlewares/auth.middleware');

const router = express.Router();

/**
 * Route Structure: /api/auth
 */

// 1. User Registration Route (Public)
// Creates user in DB and returns a JWT
router.post('/register', registerUser);

// 2. User Login Route (Public)
// Verifies credentials against BCrypt hash and returns a JWT
router.post('/login', loginUser);

// 3. SECURED Protected Route (Private)
// REQUIRES a valid JSON Web Token in the header to execute `protect`.
// If no token is provided, the request terminates immediately without hitting `getUserProfile`.
router.get('/profile', protect, getUserProfile);

module.exports = router;
