/**
 * User ID Middleware
 * 
 * Automatically adds user_id to all requests
 * Equivalent to Laravel's UserIdMiddleware
 * 
 * TODO: SECURITY - Implement proper authentication before production
 * This currently hardcodes user_id to 1 for development purposes
 */

const userIdMiddleware = (req, res, next) => {
    // TODO: Replace this with actual authentication logic
    // Example with JWT:
    // const token = req.headers.authorization?.split(' ')[1];
    // const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // req.body.user_id = decoded.userId;
    
    // TEMPORARY: Hardcoded for development
    req.body.user_id = 1;
    
    next();
};

module.exports = userIdMiddleware;
