const express = require('express');
const router = express.Router();
const ApiController = require('../../controllers/SystemName/ApiController');
const userIdMiddleware = require('../../middleware/userIdMiddleware');
// const authMiddleware = require('../../middleware/authMiddleware'); // Use this in production

/**
 * System Name Routes
 * 
 * Rename 'system-name' to your system name
 * Equivalent to Laravel's RouteController
 */

// Apply user-id middleware to all routes
// TODO: Replace userIdMiddleware with authMiddleware in production
router.use(userIdMiddleware);

/**
 * API Routes
 * Rename 'api' based on module name
 * Example: /users, /products, etc.
 */

// GET - Retrieve all records or search
router.get('/api', ApiController.get);

// GET - Retrieve single record by ID
router.get('/api/:id', ApiController.get);

// POST - Create new record
router.post('/api', ApiController.post);

// PUT - Update existing record
router.put('/api/:id', ApiController.update);

// PATCH - Partial update (can use same controller method)
router.patch('/api/:id', ApiController.update);

// DELETE - Delete record
router.delete('/api/:id', ApiController.delete);

// POST - Upload file (separate endpoint recommended)
router.post('/api/:id/upload', ApiController.upload);

/**
 * Add other routes for other controllers as needed
 * Example:
 * const AnotherController = require('../../controllers/SystemName/AnotherController');
 * router.get('/another', AnotherController.get);
 */

module.exports = router;
