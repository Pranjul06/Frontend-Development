const express = require('express');
const path = require('path');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 6001;

// Security and Logging middlewares
// We heavily customize helmet's Content Security Policy to allow our inline scripts and external fonts
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'", "'unsafe-inline'"],
            styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
            fontSrc: ["'self'", "https://fonts.gstatic.com"],
            imgSrc: ["'self'", "data:"]
        }
    }
}));
app.use(cors());
app.use(morgan('dev'));

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// SPA Catch-all Route:
// For any GET request that doesn't match a static file, we send back index.html.
// This allows the Client-Side Router to handle the UI state in the browser.
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`\n=========================================`);
    console.log(`🚀 Task 4 SPA Backend Started!`);
    console.log(`🌐 Application: http://localhost:${PORT}`);
    console.log(`=========================================\n`);
});
