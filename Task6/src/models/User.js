const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// 1. Define the User Data Schema
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, 'Username is required'],
        unique: true,
        trim: true,
        minlength: [3, 'Username must be at least 3 characters']
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        match: [
            /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,5})+$/,
            'Please add a valid email address'
        ]
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [6, 'Password must be at least 6 characters'],
        select: false // SECURITY: Never return the password block in standard queries by default!
    }
}, {
    timestamps: true // Automatically creates createdAt and updatedAt fields
});

// 2. Mongoose Pre-Save Hook (Encryption)
// This code intercepts the data right before it hits the database
userSchema.pre('save', async function(next) {
    // Only run this function if password was modified (not on other update functions)
    if (!this.isModified('password')) {
        return next();
    }

    // Generate a secure cryptographic salt
    const salt = await bcrypt.genSalt(10);
    
    // Hash the plaintext password with the salt
    // Replaces the plaintext string with the irreversible hash string
    this.password = await bcrypt.hash(this.password, salt);
    
    next();
});

// 3. Document Instance Method
// Attach a function directly to the User object to verify incoming passwords during Login
userSchema.methods.matchPassword = async function(enteredPassword) {
    // securely compares the plaintext attempt against the hashed DB record
    return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
