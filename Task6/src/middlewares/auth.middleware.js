const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Authorization Middleware (`protect`)
 * 
 * Intercepts requests to private routes. It looks for the 'Authorization' header.
 * Form expected: "Bearer <token>"
 * If the token is cryptographically valid and unexpired, it fetches the user from MongoDB
 * and attaches them to `req.user`, allowing the controller to proceed (`next()`).
 * If invalid, it blocks the request immediately with a 401 Unauthorized status.
 */
const protect = async (req, res, next) => {
    let token;

    // 1. Check if the header exists and starts with 'Bearer'
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // 2. Extract the token from the string (e.g. "Bearer eyJhbGci...")
            token = req.headers.authorization.split(' ')[1];

            // 3. Verify the token computationally using our symmetric secret key
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // 4. Extract the user ID payload from the verified token and query MongoDB
            // We use .select('-password') to ensure we don't accidentally pull the hash into req.user
            req.user = await User.findById(decoded.id).select('-password');

            // Proceed to the protected controller logic
            next();
            
        } catch (error) {
            console.error('[Middleware Blocked] Token Verification Failed:', error.message);
            return res.status(401).json({ success: false, message: 'Not authorized, token failed validation' });
        }
    } else {
        // No token provided at all
        return res.status(401).json({ success: false, message: 'Not authorized, no bearer token provided' });
    }
};

module.exports = { protect };
