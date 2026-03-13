const { validationResult } = require('express-validator');

/**
 * Validation Middleware
 * Checks for errors from express-validator rules globally.
 */
const validate = (req, res, next) => {
    const errors = validationResult(req);
    
    if (!errors.isEmpty()) {
        console.log(`[VALIDATION FAILED] ${errors.array().length} errors found.`);
        return res.status(400).render('index', { 
            errors: errors.array(),
            oldInput: req.body 
        });
    }
    
    next();
};

module.exports = validate;
