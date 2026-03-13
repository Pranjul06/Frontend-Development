const express = require('express');
const path = require('path');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');

const app = express();

// ==========================================
// 1. SECURITY & UTILITY MIDDLEWARES
// ==========================================
// Adjust Content Security Policy to allow external resources like Bootstrap CDN and Google Fonts
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'", "'unsafe-inline'", "https://cdn.jsdelivr.net"],
            styleSrc: ["'self'", "'unsafe-inline'", "https://cdn.jsdelivr.net", "https://fonts.googleapis.com"],
            fontSrc: ["'self'", "https://fonts.gstatic.com"],
            imgSrc: ["'self'", "data:", "https://images.unsplash.com", "https://ui-avatars.com"]
        }
    }
}));

app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(morgan('dev'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ==========================================
// 2. STATIC FILES & VIEW ENGINE
// ==========================================
// Serve static assets from the 'public' folder (CSS, Images, etc.)
app.use(express.static(path.join(__dirname, '../public')));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ==========================================
// 3. ROUTE REGISTRATION
// ==========================================
app.get('/', (req, res) => {
    // We only need a single view for this landing page task
    res.render('index');
});

// ==========================================
// 4. GLOBAL ERROR HANDLING
// ==========================================
app.use((req, res, next) => {
    res.status(404).json({ success: false, message: 'Not Found' });
});

module.exports = app;
