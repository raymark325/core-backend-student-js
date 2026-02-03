const db = require('../../config/database');
const ResponseHelper = require('../../helpers/ResponseHelper');
const ValidationHelper = require('../../helpers/ValidationHelper');
const logger = require('../../config/logger');

/**
 * API Controller Template
 * 
 * Replace 'SystemName' based on the folder/module name
 * Replace 'ApiController' based on module name + ApiController
 * Example: UserApiController, ProductApiController, etc.
 * 
 * Equivalent to Laravel's ApiController
 */

class ApiController {
    /**
     * Configuration
     * Modify these based on your module requirements
     */
    
    // Modify accepted parameters
    static acceptedParameters = [
        'id',
        'accepted_parameter1',
        'accepted_parameter2'
    ];

    // Modify required fields based on accepted parameters
    static requiredFields = [
        'id',
        'accepted_parameter1'
    ];

    // Modify response columns
    static responseColumns = [
        'id',
        'response_column1',
        'response_column2'
    ];

    // Modify table name
    static tableName = 'table_name';

    /**
     * GET - Retrieve records
     * 
     * @param {Object} req - Express request object
     * @param {Object} res - Express response object
     */
    static async get(req, res) {
        const response = new ResponseHelper(req);
        const { id } = req.params;
        const { search_keyword } = req.query;

        try {
            // If ID is provided, get single record
            if (id && ValidationHelper.isValidId(id)) {
                const record = await db.findOne(ApiController.tableName, { id });
                
                if (!record) {
                    return response.notFoundResponse(res, 'Record not found');
                }
                
                return response.buildApiResponse(res, record, ApiController.responseColumns);
            }

            // If search keyword is provided
            if (search_keyword) {
                // TODO: Implement search logic
                // Example:
                // const sql = `SELECT * FROM ${db.addPrefix(ApiController.tableName)} 
                //              WHERE column_name LIKE ?`;
                // const records = await db.query(sql, [`%${search_keyword}%`]);
                
                return response.errorResponse(res, 'Search not implemented yet', 501);
            }

            // Get all records
            const records = await db.findMany(ApiController.tableName);
            return response.buildApiResponse(res, records, ApiController.responseColumns);

        } catch (error) {
            logger.error('Error in ApiController.get', { error: error.message });
            return response.serverErrorResponse(res, error.message);
        }
    }

    /**
     * POST - Create new record
     * 
     * @param {Object} req - Express request object
     * @param {Object} res - Express response object
     */
    static async post(req, res) {
        const response = new ResponseHelper(req);
        const validator = new ValidationHelper(req, res);

        try {
            // Validate request
            const payload = validator.validateRequest(
                ApiController.acceptedParameters,
                ApiController.requiredFields
            );

            if (!payload) {
                return; // Validation failed, response already sent
            }

            /**
             * TODO: Add additional validations here
             * Example:
             * if (!ValidationHelper.isValidEmail(payload.email)) {
             *     return response.errorResponse(res, 'Invalid email format');
             * }
             */

            /**
             * TODO: Insert your code here
             * 
             * Example:
             * const insertId = await db.insert(ApiController.tableName, payload);
             * const newRecord = await db.findOne(ApiController.tableName, { id: insertId });
             * return response.buildApiResponse(res, newRecord, ApiController.responseColumns);
             */

            return response.errorResponse(res, 'POST method not implemented yet', 501);

        } catch (error) {
            logger.error('Error in ApiController.post', { error: error.message });
            return response.serverErrorResponse(res, error.message);
        }
    }

    /**
     * PUT/PATCH - Update existing record
     * 
     * @param {Object} req - Express request object
     * @param {Object} res - Express response object
     */
    static async update(req, res) {
        const response = new ResponseHelper(req);
        const validator = new ValidationHelper(req, res);
        const { id } = req.params;

        try {
            // Validate ID
            if (!id || !ValidationHelper.isValidId(id)) {
                return response.invalidParameterResponse(res);
            }

            // Validate request
            const payload = validator.validateRequest(
                ApiController.acceptedParameters,
                [] // No required fields for update
            );

            if (!payload) {
                return; // Validation failed, response already sent
            }

            // Check if ID in body matches ID in params
            if (payload.id && payload.id != id) {
                return response.errorResponse(res, "ID doesn't match!");
            }

            /**
             * TODO: Add additional validations here
             */

            /**
             * TODO: Insert your code here
             * 
             * Example:
             * // Check if record exists
             * const existingRecord = await db.findOne(ApiController.tableName, { id });
             * if (!existingRecord) {
             *     return response.notFoundResponse(res, 'Record not found');
             * }
             * 
             * // Update record
             * delete payload.id; // Don't update ID
             * await db.update(ApiController.tableName, payload, { id });
             * 
             * // Get updated record
             * const updatedRecord = await db.findOne(ApiController.tableName, { id });
             * return response.buildApiResponse(res, updatedRecord, ApiController.responseColumns);
             */

            return response.errorResponse(res, 'UPDATE method not implemented yet', 501);

        } catch (error) {
            logger.error('Error in ApiController.update', { error: error.message });
            return response.serverErrorResponse(res, error.message);
        }
    }

    /**
     * DELETE - Delete record
     * 
     * @param {Object} req - Express request object
     * @param {Object} res - Express response object
     */
    static async delete(req, res) {
        const response = new ResponseHelper(req);
        const { id } = req.params;

        try {
            // Validate ID from params
            if (!id || !ValidationHelper.isValidId(id)) {
                return response.invalidParameterResponse(res);
            }

            // Validate ID from body
            if (!req.body.id || !ValidationHelper.isValidId(req.body.id)) {
                return response.invalidParameterResponse(res);
            }

            // Check if IDs match
            if (req.body.id != id) {
                return response.errorResponse(res, "ID doesn't match!");
            }

            /**
             * TODO: Insert your code here
             * 
             * Example:
             * // Check if record exists
             * const existingRecord = await db.findOne(ApiController.tableName, { id });
             * if (!existingRecord) {
             *     return response.notFoundResponse(res, 'Record not found');
             * }
             * 
             * // Delete record
             * await db.delete(ApiController.tableName, { id });
             * return response.successResponse(res, 'Record deleted successfully');
             */

            return response.errorResponse(res, 'DELETE method not implemented yet', 501);

        } catch (error) {
            logger.error('Error in ApiController.delete', { error: error.message });
            return response.serverErrorResponse(res, error.message);
        }
    }

    /**
     * UPLOAD - Handle file upload
     * 
     * @param {Object} req - Express request object
     * @param {Object} res - Express response object
     */
    static async upload(req, res) {
        const response = new ResponseHelper(req);
        const validator = new ValidationHelper(req, res);
        const { id } = req.params;

        try {
            // Validate ID
            if (!id || !ValidationHelper.isValidId(id)) {
                return response.invalidParameterResponse(res);
            }

            // Validate request
            const payload = validator.validateRequest(
                ApiController.acceptedParameters,
                []
            );

            if (!payload) {
                return; // Validation failed, response already sent
            }

            /**
             * TODO: Add file upload logic here
             * 
             * Note: You'll need to add multer middleware for file uploads
             * Example:
             * const multer = require('multer');
             * const upload = multer({ dest: 'uploads/' });
             * 
             * Then in routes:
             * router.post('/api/:id/upload', upload.single('file'), ApiController.upload);
             * 
             * Access file with: req.file
             */

            return response.errorResponse(res, 'UPLOAD method not implemented yet', 501);

        } catch (error) {
            logger.error('Error in ApiController.upload', { error: error.message });
            return response.serverErrorResponse(res, error.message);
        }
    }
}

module.exports = ApiController;
