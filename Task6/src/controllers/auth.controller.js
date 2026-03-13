const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Helper function to cryptographically sign a JWT with the user's ID payload
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || '30d',
    });
};

/**
 * @desc    Register a new user
 * @route   POST /api/auth/register
 * @access  Public
 */
exports.registerUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // 1. Validation Check (Missing Fields)
        if (!username || !email || !password) {
            return res.status(400).json({ success: false, message: 'Please provide all required fields' });
        }

        // 2. Uniqueness Check (Does user exist?)
        const userExists = await User.findOne({ $or: [{ email }, { username }] });
        if (userExists) {
            return res.status(400).json({ success: false, message: 'User with that email or username already exists' });
        }

        // 3. Database Write (Mongoose hook intercepts and bcrypt-hashes the password automatically)
        const user = await User.create({
            username,
            email,
            password
        });

        if (user) {
            console.log(`[Auth] New User Registered: ${user.username} (${user._id})`);
            
            // 4. Send Response (Return JWT Token!)
            res.status(201).json({
                success: true,
                message: 'Registration successful',
                data: {
                    _id: user._id,
                    username: user.username,
                    email: user.email,
                    token: generateToken(user._id)
                }
            });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server error during registration', error: error.message });
    }
};

/**
 * @desc    Authenticate user & get token (Login)
 * @route   POST /api/auth/login
 * @access  Public
 */
exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Validation
        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Please provide email and password' });
        }

        // 2. User Lookup (Must explicitly tell Mongoose to include password field since we disabled it in Schema)
        const user = await User.findOne({ email }).select('+password');
        
        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        // 3. Password Verification (Triggering bcrypt.compare instance method we built)
        const isMatch = await user.matchPassword(password);
        
        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        console.log(`[Auth] User Logged In: ${user.username} (${user._id})`);

        // 4. Success -> Issue JWT
        res.status(200).json({
            success: true,
            message: 'Login successful',
            data: {
                _id: user._id,
                username: user.username,
                email: user.email,
                token: generateToken(user._id)
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server error during login', error: error.message });
    }
};

/**
 * @desc    Get current logged in user profile
 * @route   GET /api/users/profile
 * @access  Private (Requires JWT Token)
 */
exports.getUserProfile = async (req, res) => {
    try {
        // Because of the 'protect' middleware, req.user is guaranteed to be populated here
        const user = await User.findById(req.user.id);
        
        if (user) {
            res.status(200).json({
                success: true,
                data: {
                    _id: user._id,
                    username: user.username,
                    email: user.email,
                    registeredAt: user.createdAt
                }
            });
        } else {
            res.status(404).json({ success: false, message: 'User not found' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server error fetching profile', error: error.message });
    }
};
