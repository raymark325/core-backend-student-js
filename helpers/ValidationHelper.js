const ResponseHelper = require('./ResponseHelper');

/**
 * Validation Helper
 * 
 * Validates incoming requests against accepted parameters and required fields
 * Equivalent to Laravel's ValidationHelper
 */

class ValidationHelper {
    constructor(req, res) {
        this.req = req;
        this.res = res;
        this.response = new ResponseHelper(req);
    }

    /**
     * Validate Request
     * 
     * @param {Array} acceptedParameters - List of accepted parameter names
     * @param {Array} requiredFields - List of required field names
     * @returns {Object|null} Validated payload or null if validation fails
     */
    validateRequest(acceptedParameters = [], requiredFields = []) {
        // Get all parameters from request body
        const payload = { ...this.req.body };

        // Check if there are any keys in the request that are not in accepted parameters
        for (const key in payload) {
            // Skip user_id as it's added by middleware
            if (key === 'user_id') continue;

            if (!acceptedParameters.includes(key)) {
                this.response.invalidParameterResponse(this.res);
                return null;
            }
        }

        // Remove user_id if it's not in accepted parameters
        if (!acceptedParameters.includes('user_id')) {
            delete payload.user_id;
        }

        // Check if all required fields are present and not empty
        for (const field of requiredFields) {
            if (!payload.hasOwnProperty(field) || 
                payload[field] === null || 
                payload[field] === '' || 
                payload[field] === undefined) {
                this.response.requiredFieldMissingResponse(this.res);
                return null;
            }
        }

        return payload;
    }

    /**
     * Validate Email
     * 
     * @param {String} email - Email to validate
     * @returns {Boolean}
     */
    static isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Validate Phone Number
     * 
     * @param {String} phone - Phone number to validate
     * @returns {Boolean}
     */
    static isValidPhone(phone) {
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
    }

    /**
     * Validate URL
     * 
     * @param {String} url - URL to validate
     * @returns {Boolean}
     */
    static isValidUrl(url) {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    }

    /**
     * Validate String Length
     * 
     * @param {String} str - String to validate
     * @param {Number} min - Minimum length
     * @param {Number} max - Maximum length
     * @returns {Boolean}
     */
    static isValidLength(str, min = 0, max = Infinity) {
        const length = str ? str.length : 0;
        return length >= min && length <= max;
    }

    /**
     * Validate Number Range
     * 
     * @param {Number} num - Number to validate
     * @param {Number} min - Minimum value
     * @param {Number} max - Maximum value
     * @returns {Boolean}
     */
    static isInRange(num, min = -Infinity, max = Infinity) {
        return num >= min && num <= max;
    }

    /**
     * Sanitize String (remove HTML tags and trim)
     * 
     * @param {String} str - String to sanitize
     * @returns {String}
     */
    static sanitizeString(str) {
        if (typeof str !== 'string') return str;
        return str.replace(/<[^>]*>/g, '').trim();
    }

    /**
     * Validate Date Format (YYYY-MM-DD)
     * 
     * @param {String} dateStr - Date string to validate
     * @returns {Boolean}
     */
    static isValidDate(dateStr) {
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
        if (!dateRegex.test(dateStr)) return false;
        
        const date = new Date(dateStr);
        return date instanceof Date && !isNaN(date);
    }

    /**
     * Validate Numeric ID
     * 
     * @param {*} id - ID to validate
     * @returns {Boolean}
     */
    static isValidId(id) {
        return !isNaN(id) && parseInt(id) > 0;
    }
}

module.exports = ValidationHelper;
