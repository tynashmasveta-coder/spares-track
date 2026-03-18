const { body, validationResult } = require('express-validator');

// Validation for User Registration
const validateUserRegistration = [
    body('username')
        .isString()
        .notEmpty()
        .withMessage('Username is required'),
    body('password')
        .isString()
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long'),
    body('email')
        .isEmail()
        .withMessage('Invalid email address'),
];

// Validation for User Login
const validateUserLogin = [
    body('username')
        .isString()
        .notEmpty()
        .withMessage('Username is required'),
    body('password')
        .isString()
        .notEmpty()
        .withMessage('Password is required'),
];

// Validation for Spare Creation
const validateSpareCreation = [
    body('name')
        .isString()
        .notEmpty()
        .withMessage('Spare name is required'),
    body('quantity')
        .isInt({ gt: 0 })
        .withMessage('Quantity must be a positive integer'),
];

// Validation for Truck Creation
const validateTruckCreation = [
    body('licensePlate')
        .isString()
        .notEmpty()
        .withMessage('License plate is required'),
    body('model')
        .isString()
        .notEmpty()
        .withMessage('Model is required'),
];

// Validation for Usage Logging
const validateUsageLogging = [
    body('spareId')
        .isString()
        .notEmpty()
        .withMessage('Spare ID is required'),
    body('quantityUsed')
        .isInt({ gt: 0 })
        .withMessage('Quantity used must be a positive integer'),
];

// Middleware to validate requests
const validatorMiddleware = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

module.exports = { 
    validateUserRegistration,
    validateUserLogin,
    validateSpareCreation,
    validateTruckCreation,
    validateUsageLogging,
    validatorMiddleware
};