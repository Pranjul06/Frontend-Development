const express = require('express');
const path = require('path');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const applicationRoutes = require('./routes/application.routes');

const app = express();

// ==========================================
// 1. SECURITY & UTILITY MIDDLEWARES
// ==========================================
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: process.env.CORS_ORIGIN || '*', methods: ['GET', 'POST'] }));
app.use(morgan('dev'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ==========================================
// 2. VIEW ENGINE CONFIGURATION
// ==========================================
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ==========================================
// 3. ROUTE REGISTRATION
// ==========================================
app.use('/', applicationRoutes);

// ==========================================
// 4. GLOBAL ERROR HANDLING
// ==========================================
app.use((req, res, next) => {
    res.status(404).render('error', { 
        status: 404, 
        message: 'Page not found' 
    });
});

app.use((err, req, res, next) => {
    console.error(`[ERROR] ${err.stack}`);
    res.status(500).render('error', { 
        status: 500, 
        message: 'Internal server error occurred' 
    });
});

module.exports = app;
