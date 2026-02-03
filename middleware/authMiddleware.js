const jwt = require('jsonwebtoken');
const ResponseHelper = require('../helpers/ResponseHelper');

/**
 * Authentication Middleware (JWT)
 * 
 * Verifies JWT token and adds user information to request
 * Use this instead of userIdMiddleware in production
 */

const authMiddleware = (req, res, next) => {
    const response = new ResponseHelper(req);
    
    try {
        // Get token from Authorization header
        const authHeader = req.headers.authorization;
        
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return response.unauthorizedResponse(res, 'No token provided');
        }
        
        const token = authHeader.split(' ')[1];
        
        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // Add user information to request
        req.user = decoded;
        req.body.user_id = decoded.userId;
        
        next();
    } catch (error) {
        if (error.name === 'JsonWebTokenError') {
            return response.unauthorizedResponse(res, 'Invalid token');
        }
        if (error.name === 'TokenExpiredError') {
            return response.unauthorizedResponse(res, 'Token expired');
        }
        return response.unauthorizedResponse(res, 'Authentication failed');
    }
};

module.exports = authMiddleware;
