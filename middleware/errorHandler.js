const logger = require('../config/logger');

/**
 * Error Handler Middleware
 * 
 * Centralized error handling for the application
 */

const errorHandler = (err, req, res, next) => {
    // Log the error
    logger.error('Error occurred', {
        error: err.message,
        stack: err.stack,
        path: req.path,
        method: req.method,
        ip: req.ip
    });

    // Default error status and message
    const status = err.status || err.statusCode || 500;
    const message = err.message || 'Internal Server Error';

    // Send error response
    res.status(status).json({
        status: 'error',
        method: req.method,
        message: process.env.NODE_ENV === 'development' ? message : 'Internal Server Error',
        ...(process.env.NODE_ENV === 'development' && { 
            stack: err.stack,
            details: err.details 
        })
    });
};

module.exports = errorHandler;
