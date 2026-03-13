const express = require('express');
const path = require('path');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const contactRoutes = require('./routes/contact.routes');

const app = express();

// ==========================================
// 1. SECURITY & UTILITY MIDDLEWARES
// ==========================================

// Helmet sets various HTTP headers to help protect your app
// We configure it to allow inline styles/scripts for our simple EJS templates
app.use(helmet({
    contentSecurityPolicy: false,
}));

// CORS filters requests from unauthorized domains
app.use(cors({
    origin: process.env.CORS_ORIGIN || '*',
    methods: ['GET', 'POST']
}));

// Morgan logs HTTP requests to the console
app.use(morgan('dev'));

// Parse incoming request bodies (URL-encoded forms and JSON)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ==========================================
// 2. VIEW ENGINE CONFIGURATION
// ==========================================

// Set EJS as the templating engine
app.set('view engine', 'ejs');
// Define the directory where views are located
app.set('views', path.join(__dirname, 'views'));

// ==========================================
// 3. ROUTE REGISTRATION
// ==========================================

// Mount the contact routes at the root path
app.use('/', contactRoutes);

// ==========================================
// 4. GLOBAL ERROR HANDLING
// ==========================================

// 404 handler for undefined routes
app.use((req, res, next) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint not found'
    });
});

// Generic Error Handler Middleware
app.use((err, req, res, next) => {
    console.error(`[ERROR] ${err.stack}`);
    
    // In production, you wouldn't send the full stack trace to the client
    const isDev = process.env.NODE_ENV === 'development';
    
    res.status(500).json({
        success: false,
        message: 'An internal server error occurred',
        error: isDev ? err.message : {}
    });
});

module.exports = app;
