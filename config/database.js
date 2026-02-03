const mysql = require('mysql2/promise');
const logger = require('./logger');

/**
 * Database Connection Pool Configuration
 * 
 * Rename 'systemDatabaseConnection' based on your subsystem
 */
const systemDatabaseConnection = mysql.createPool({
    host: process.env.DB_HOST || '127.0.0.1',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'system_database',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    enableKeepAlive: true,
    keepAliveInitialDelay: 0
});

/**
 * Add additional database connections here if needed
 * Example:
 * 
 * const anotherDatabaseConnection = mysql.createPool({
 *     host: process.env.DB2_HOST,
 *     // ... other config
 * });
 */

// Test connection on startup
systemDatabaseConnection.getConnection()
    .then(connection => {
        logger.info('Database pool created successfully');
        connection.release();
    })
    .catch(err => {
        logger.error('Failed to create database pool', { error: err.message });
    });

/**
 * Helper function to add table prefix
 */
const addPrefix = (tableName) => {
    const prefix = process.env.DB_PREFIX || 'tbl_';
    return `${prefix}${tableName}`;
};

/**
 * Helper function to execute queries with error handling
 */
const query = async (sql, params = []) => {
    try {
        const [rows] = await systemDatabaseConnection.execute(sql, params);
        return rows;
    } catch (error) {
        logger.error('Database query error', {
            error: error.message,
            sql: sql,
            params: params
        });
        throw error;
    }
};

/**
 * Helper function to get a single record
 */
const findOne = async (table, conditions = {}, columns = '*') => {
    const tableName = addPrefix(table);
    const whereClause = Object.keys(conditions).map(key => `${key} = ?`).join(' AND ');
    const values = Object.values(conditions);
    
    const sql = `SELECT ${columns} FROM ${tableName} ${whereClause ? 'WHERE ' + whereClause : ''} LIMIT 1`;
    const results = await query(sql, values);
    
    return results.length > 0 ? results[0] : null;
};

/**
 * Helper function to get multiple records
 */
const findMany = async (table, conditions = {}, columns = '*', limit = null, offset = 0) => {
    const tableName = addPrefix(table);
    const whereClause = Object.keys(conditions).map(key => `${key} = ?`).join(' AND ');
    const values = Object.values(conditions);
    
    let sql = `SELECT ${columns} FROM ${tableName} ${whereClause ? 'WHERE ' + whereClause : ''}`;
    
    if (limit) {
        sql += ` LIMIT ${limit} OFFSET ${offset}`;
    }
    
    return await query(sql, values);
};

/**
 * Helper function to insert a record
 */
const insert = async (table, data) => {
    const tableName = addPrefix(table);
    const columns = Object.keys(data).join(', ');
    const placeholders = Object.keys(data).map(() => '?').join(', ');
    const values = Object.values(data);
    
    const sql = `INSERT INTO ${tableName} (${columns}) VALUES (${placeholders})`;
    const result = await query(sql, values);
    
    return result.insertId;
};

/**
 * Helper function to update a record
 */
const update = async (table, data, conditions) => {
    const tableName = addPrefix(table);
    const setClause = Object.keys(data).map(key => `${key} = ?`).join(', ');
    const whereClause = Object.keys(conditions).map(key => `${key} = ?`).join(' AND ');
    const values = [...Object.values(data), ...Object.values(conditions)];
    
    const sql = `UPDATE ${tableName} SET ${setClause} WHERE ${whereClause}`;
    const result = await query(sql, values);
    
    return result.affectedRows;
};

/**
 * Helper function to delete a record
 */
const deleteRecord = async (table, conditions) => {
    const tableName = addPrefix(table);
    const whereClause = Object.keys(conditions).map(key => `${key} = ?`).join(' AND ');
    const values = Object.values(conditions);
    
    const sql = `DELETE FROM ${tableName} WHERE ${whereClause}`;
    const result = await query(sql, values);
    
    return result.affectedRows;
};

module.exports = {
    // Export the connection pool
    pool: systemDatabaseConnection,
    
    // Export helper functions
    query,
    findOne,
    findMany,
    insert,
    update,
    delete: deleteRecord,
    addPrefix,
    
    // Export connection methods
    getConnection: () => systemDatabaseConnection.getConnection(),
    end: () => systemDatabaseConnection.end()
};
