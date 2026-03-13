const { validationResult } = require('express-validator');

/**
 * Validation Middleware
 * Checks for errors from express-validator rules mapped in routes.
 */
const validate = (req, res, next) => {
    const errors = validationResult(req);
    
    if (!errors.isEmpty()) {
        // We pass the errors and the previous input back to the form view
        return res.status(400).render('index', { 
            errors: errors.array(),
            oldInput: req.body 
        });
    }
    
    next();
};

module.exports = validate;
