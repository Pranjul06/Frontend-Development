const express = require('express');
const { body } = require('express-validator');
const appController = require('../controllers/application.controller');
const validate = require('../middlewares/validation.middleware');

const router = express.Router();

/**
 * @route   GET /
 * @desc    Render the primary job application form
 */
router.get('/', appController.renderForm);

/**
 * @route   GET /dashboard
 * @desc    Render the dashboard tracking submitted data
 */
router.get('/dashboard', appController.renderDashboard);

/**
 * @route   POST /submit
 * @desc    Handle form submission with server-side validation
 */
router.post(
    '/submit',
    [
        // Server-Side Validation Rules
        body('fullName')
            .trim()
            .notEmpty().withMessage('Full name is strictly required')
            .isLength({ min: 3, max: 100 }).withMessage('Name must be between 3 and 100 characters')
            .escape(), // Prevent XSS

        body('email')
            .trim()
            .notEmpty().withMessage('Email address is required')
            .isEmail().withMessage('Please provide a valid email format (e.g., mail@domain.com)')
            .normalizeEmail(), // Automatically lowercase and fix some formats

        body('phone')
            .trim()
            .notEmpty().withMessage('Contact number is required')
            .matches(/^[0-9]{10,15}$/).withMessage('Phone number must contain between 10 and 15 digits only')
            .escape(),

        body('dob')
            .trim()
            .notEmpty().withMessage('Date of Birth is required')
            .isDate({ format: 'YYYY-MM-DD' }).withMessage('Valid Date of Birth is required (YYYY-MM-DD)'),
            
        body('gender')
            .trim()
            .notEmpty().withMessage('Please select a gender')
            .isIn(['Male', 'Female', 'Other', 'Prefer not to say']).withMessage('Invalid gender selection')
            .escape(),

        body('department')
            .trim()
            .notEmpty().withMessage('Please select an origin department')
            .isIn(['Engineering', 'Design', 'Marketing', 'Sales', 'HR']).withMessage('Invalid department selection')
            .escape(),

        body('additionalInfo')
            .optional({ nullable: true, checkFalsy: true })
            .trim()
            .isLength({ max: 500 }).withMessage('Comments cannot exceed 500 characters')
            .escape()
    ],
    validate, // Intercepts requests immediately if any rule above fails
    appController.handleSubmission
);

module.exports = router;
