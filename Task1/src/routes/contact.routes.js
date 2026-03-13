const express = require('express');
const { body } = require('express-validator');
const contactController = require('../controllers/contact.controller');
const validate = require('../middlewares/validation.middleware');

const router = express.Router();

/**
 * @route   GET /
 * @desc    Render the contact form
 * @access  Public
 */
router.get('/', contactController.renderForm);

/**
 * @route   POST /submit
 * @desc    Handle contact form submission
 * @access  Public
 */
router.post(
    '/submit',
    [
        // Express Validator rules
        body('username')
            .trim()
            .notEmpty().withMessage('Name is required')
            .isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters')
            .escape(), // Sanitize input
        
        body('email')
            .trim()
            .notEmpty().withMessage('Email is required')
            .isEmail().withMessage('Please provide a valid email address')
            .normalizeEmail(), // Sanitize input

        body('message')
            .trim()
            .notEmpty().withMessage('Message is required')
            .isLength({ min: 10, max: 1000 }).withMessage('Message must be between 10 and 1000 characters')
            .escape() // Sanitize input
    ],
    validate, // Custom middleware to handle validation results
    contactController.handleSubmission
);

module.exports = router;
