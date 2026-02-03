/**
 * Response Helper
 * 
 * Provides standardized JSON response formatting for the API
 * Equivalent to Laravel's ResponseHelper
 */

class ResponseHelper {
    constructor(req) {
        this.method = req.method;
    }

    /**
     * Build API Response with filtered data
     * 
     * @param {Array|Object} data - Data to return
     * @param {Array} responseColumns - Columns to include in response
     * @returns {Object} Express response
     */
    buildApiResponse(res, data = [], responseColumns = []) {
        // Convert single object to array
        if (!Array.isArray(data)) {
            data = [data];
        }

        // Filter data based on response columns
        const filteredData = data.map(record => {
            const filtered = {};
            responseColumns.forEach(key => {
                if (record.hasOwnProperty(key)) {
                    filtered[key] = record[key];
                }
            });
            return filtered;
        });

        return res.status(200).json({
            status: 'success',
            method: this.method,
            data: filteredData
        });
    }

    /**
     * Success Response
     * 
     * @param {Object} res - Express response object
     * @param {String} message - Success message
     * @returns {Object} Express response
     */
    successResponse(res, message = 'Operation successful') {
        return res.status(200).json({
            status: 'success',
            method: this.method,
            message: message
        });
    }

    /**
     * Error Response
     * 
     * @param {Object} res - Express response object
     * @param {String|Object} errors - Error message or object
     * @param {Number} statusCode - HTTP status code (default: 422)
     * @returns {Object} Express response
     */
    errorResponse(res, errors = 'An error occurred', statusCode = 422) {
        return res.status(statusCode).json({
            status: 'fail',
            method: this.method,
            message: errors
        });
    }

    /**
     * Invalid Parameter Response
     * 
     * @param {Object} res - Express response object
     * @returns {Object} Express response
     */
    invalidParameterResponse(res) {
        return res.status(422).json({
            status: 'fail',
            method: this.method,
            message: 'Invalid Parameters'
        });
    }

    /**
     * Required Field Missing Response
     * 
     * @param {Object} res - Express response object
     * @returns {Object} Express response
     */
    requiredFieldMissingResponse(res) {
        return res.status(422).json({
            status: 'fail',
            method: this.method,
            message: 'Required Fields are missing'
        });
    }

    /**
     * Not Found Response
     * 
     * @param {Object} res - Express response object
     * @param {String} message - Custom message
     * @returns {Object} Express response
     */
    notFoundResponse(res, message = 'Resource not found') {
        return res.status(404).json({
            status: 'fail',
            method: this.method,
            message: message
        });
    }

    /**
     * Unauthorized Response
     * 
     * @param {Object} res - Express response object
     * @param {String} message - Custom message
     * @returns {Object} Express response
     */
    unauthorizedResponse(res, message = 'Unauthorized') {
        return res.status(401).json({
            status: 'fail',
            method: this.method,
            message: message
        });
    }

    /**
     * Forbidden Response
     * 
     * @param {Object} res - Express response object
     * @param {String} message - Custom message
     * @returns {Object} Express response
     */
    forbiddenResponse(res, message = 'Forbidden') {
        return res.status(403).json({
            status: 'fail',
            method: this.method,
            message: message
        });
    }

    /**
     * Server Error Response
     * 
     * @param {Object} res - Express response object
     * @param {String} message - Custom message
     * @returns {Object} Express response
     */
    serverErrorResponse(res, message = 'Internal Server Error') {
        return res.status(500).json({
            status: 'error',
            method: this.method,
            message: message
        });
    }
}

module.exports = ResponseHelper;
