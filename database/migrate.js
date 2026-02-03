const db = require('../config/database');
const logger = require('../config/logger');

/**
 * Database Migration Example
 * 
 * This is a simple migration system for creating tables
 * For production, consider using a migration library like Knex.js
 */

const migrations = [
    {
        name: 'create_users_table',
        up: async () => {
            const sql = `
                CREATE TABLE IF NOT EXISTS ${db.addPrefix('users')} (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    name VARCHAR(255) NOT NULL,
                    email VARCHAR(255) UNIQUE NOT NULL,
                    password VARCHAR(255) NOT NULL,
                    role VARCHAR(50) DEFAULT 'user',
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
            `;
            await db.query(sql);
            logger.info('Created users table');
        },
        down: async () => {
            const sql = `DROP TABLE IF EXISTS ${db.addPrefix('users')};`;
            await db.query(sql);
            logger.info('Dropped users table');
        }
    },
    // Add more migrations here
    {
        name: 'create_example_table',
        up: async () => {
            const sql = `
                CREATE TABLE IF NOT EXISTS ${db.addPrefix('example')} (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    accepted_parameter1 VARCHAR(255),
                    accepted_parameter2 TEXT,
                    user_id INT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                    FOREIGN KEY (user_id) REFERENCES ${db.addPrefix('users')}(id) ON DELETE CASCADE
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
            `;
            await db.query(sql);
            logger.info('Created example table');
        },
        down: async () => {
            const sql = `DROP TABLE IF EXISTS ${db.addPrefix('example')};`;
            await db.query(sql);
            logger.info('Dropped example table');
        }
    }
];

/**
 * Run migrations
 */
const runMigrations = async () => {
    try {
        logger.info('Starting migrations...');
        
        for (const migration of migrations) {
            logger.info(`Running migration: ${migration.name}`);
            await migration.up();
        }
        
        logger.info('All migrations completed successfully');
        process.exit(0);
    } catch (error) {
        logger.error('Migration failed', { error: error.message });
        process.exit(1);
    }
};

/**
 * Rollback migrations
 */
const rollbackMigrations = async () => {
    try {
        logger.info('Rolling back migrations...');
        
        // Run in reverse order
        for (let i = migrations.length - 1; i >= 0; i--) {
            logger.info(`Rolling back migration: ${migrations[i].name}`);
            await migrations[i].down();
        }
        
        logger.info('All migrations rolled back successfully');
        process.exit(0);
    } catch (error) {
        logger.error('Rollback failed', { error: error.message });
        process.exit(1);
    }
};

// Command line interface
const command = process.argv[2];

if (command === 'up') {
    runMigrations();
} else if (command === 'down') {
    rollbackMigrations();
} else {
    console.log('Usage:');
    console.log('  node database/migrate.js up    - Run migrations');
    console.log('  node database/migrate.js down  - Rollback migrations');
    process.exit(1);
}
