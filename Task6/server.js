require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const connectDB = require('./src/config/db');
const authRoutes = require('./src/routes/auth.routes');

const app = express();

// ==========================================
// DB Connection & App Initialization
// ==========================================
// 1. Establish asynchronous connection to MongoDB via Mongoose
connectDB();

// 2. Load Enterprise Security Middlewares
app.use(helmet());
app.use(morgan('dev'));
app.use(cors());

// 3. Crucial Parse Middleware: allows us to receive POST payloads (JSON)
app.use(express.json()); 

// ==========================================
// Route Mounts
// ==========================================
// All authentication traffic flows here
app.use('/api/auth', authRoutes);

// Root health check endpoint
app.get('/', (req, res) => {
    res.json({ message: 'Task 6 Authentication API is running securely.', status: 'OK' });
});

// ==========================================
// Start Server
// ==========================================
const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
    console.log(`\n======================================================`);
    console.log(`🚀 Task 6 Secure Auth API Server Online`);
    console.log(`📡 URL: http://localhost:${PORT}`);
    console.log(`🔐 Encryption: bcrypt active | Token Layer: JWT active`);
    console.log(`======================================================\n`);
});
