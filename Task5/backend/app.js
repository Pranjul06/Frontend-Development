const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const taskRoutes = require('./src/routes/task.routes');

const app = express();

// ==========================================
// 1. MIDDLEWARES
// ==========================================
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json()); // Essential for parsing incoming JSON payloads in POST/PUT

// CORS Configuration
// Allows the React frontend running on Vite's default dev port (5173) to securely access our API.
app.use(cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true 
}));

// ==========================================
// 2. ROUTE REGISTRATION (API Endpoints)
// ==========================================
// Prefix all task-related routes with '/api/tasks'
app.use('/api/tasks', taskRoutes);

// Healthcheck Route
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'ok', message: 'Task 5 API Backend is running.' });
});

module.exports = app;
