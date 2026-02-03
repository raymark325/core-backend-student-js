# Express.js Backend - Converted from Laravel

This is an Express.js REST API backend converted from the Laravel template. It maintains the same architecture and patterns as the original Laravel codebase.

## 📋 Features

- ✅ RESTful API architecture
- ✅ Modular controller structure
- ✅ Standardized response handling
- ✅ Request validation
- ✅ Database connection pooling
- ✅ Logging with Winston
- ✅ Security middleware (Helmet, CORS, Rate Limiting)
- ✅ JWT authentication ready
- ✅ Error handling

## 🚀 Quick Start

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- MySQL database

### Installation

1. **Install dependencies**

    ```bash
    npm install
    ```

2. **Configure environment**

    ```bash
    cp .env.example .env
    ```

    Edit `.env` and update your database credentials:

    ```env
    DB_HOST=127.0.0.1
    DB_PORT=3306
    DB_NAME=your_database_name
    DB_USER=root
    DB_PASSWORD=your_password
    ```

3. **Create logs directory**

    ```bash
    mkdir logs
    ```

4. **Start the server**

    ```bash
    # Development mode (with auto-reload)
    npm run dev

    # Production mode
    npm start
    ```

5. **Test the API**
    ```bash
    curl http://localhost:3000/health
    ```

## 📁 Project Structure

```
express-backend/
├── config/
│   ├── database.js          # Database configuration & helpers
│   └── logger.js            # Winston logger configuration
├── controllers/
│   └── SystemName/
│       └── ApiController.js # Template API controller
├── helpers/
│   ├── ResponseHelper.js    # Standardized API responses
│   └── ValidationHelper.js  # Request validation
├── middleware/
│   ├── authMiddleware.js    # JWT authentication
│   ├── errorHandler.js      # Global error handler
│   └── userIdMiddleware.js  # User ID injection (dev)
├── routes/
│   └── SystemName/
│       └── routes.js        # Route definitions
├── logs/                    # Application logs
├── .env                     # Environment variables
├── .env.example            # Environment template
├── package.json            # Dependencies
└── server.js               # Main application file
```

## 🔧 Configuration

### Environment Variables

| Variable         | Description       | Default           |
| ---------------- | ----------------- | ----------------- |
| `NODE_ENV`       | Environment mode  | `development`     |
| `PORT`           | Server port       | `3000`            |
| `DB_HOST`        | Database host     | `127.0.0.1`       |
| `DB_PORT`        | Database port     | `3306`            |
| `DB_NAME`        | Database name     | `system_database` |
| `DB_USER`        | Database user     | `root`            |
| `DB_PASSWORD`    | Database password | ``                |
| `DB_PREFIX`      | Table prefix      | `tbl_`            |
| `JWT_SECRET`     | JWT secret key    | Required for auth |
| `JWT_EXPIRES_IN` | Token expiration  | `24h`             |
| `LOG_LEVEL`      | Logging level     | `info`            |

## 📝 Creating a New Module

### Step 1: Copy the Template

```bash
cp -r controllers/SystemName controllers/YourModule
cp -r routes/SystemName routes/YourModule
```

### Step 2: Update Controller

Edit `controllers/YourModule/ApiController.js`:

```javascript
class ApiController {
    static acceptedParameters = ["id", "name", "email"];

    static requiredFields = ["name", "email"];

    static responseColumns = ["id", "name", "email", "created_at"];

    static tableName = "users"; // Your table name (without prefix)

    // Implement your CRUD methods...
}
```

### Step 3: Update Routes

Edit `routes/YourModule/routes.js`:

```javascript
const ApiController = require("../../controllers/YourModule/ApiController");

router.get("/users", ApiController.get);
router.post("/users", ApiController.post);
// ... other routes
```

### Step 4: Register Routes

Edit `server.js`:

```javascript
const yourModuleRoutes = require("./routes/YourModule/routes");
app.use("/api/your-module", yourModuleRoutes);
```

## 🔐 Authentication

### Development Mode (Current)

Uses `userIdMiddleware` which hardcodes `user_id = 1`.

### Production Mode (Recommended)

Replace `userIdMiddleware` with `authMiddleware` in your routes:

```javascript
// routes/YourModule/routes.js
const authMiddleware = require("../../middleware/authMiddleware");
router.use(authMiddleware); // Instead of userIdMiddleware
```

Generate JWT tokens:

```javascript
const jwt = require("jsonwebtoken");

const token = jwt.sign(
    { userId: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN },
);
```

Use token in requests:

```bash
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3000/api/users
```

## 📡 API Endpoints

### Health Check

```
GET /health
```

### Module Endpoints (Template)

```
GET    /api/system-name/api          # Get all records
GET    /api/system-name/api/:id      # Get single record
POST   /api/system-name/api          # Create record
PUT    /api/system-name/api/:id      # Update record
DELETE /api/system-name/api/:id      # Delete record
POST   /api/system-name/api/:id/upload # Upload file
```

## 📊 Response Format

### Success Response

```json
{
    "status": "success",
    "method": "GET",
    "data": [
        {
            "id": 1,
            "name": "Example"
        }
    ]
}
```

### Error Response

```json
{
    "status": "fail",
    "method": "POST",
    "message": "Invalid Parameters"
}
```

## 🗄️ Database Helpers

The database module provides helper functions:

```javascript
const db = require("./config/database");

// Find one record
const user = await db.findOne("users", { id: 1 });

// Find many records
const users = await db.findMany("users", { status: "active" });

// Insert record
const insertId = await db.insert("users", {
    name: "John",
    email: "john@example.com",
});

// Update record
await db.update("users", { name: "Jane" }, { id: 1 });

// Delete record
await db.delete("users", { id: 1 });

// Custom query
const results = await db.query("SELECT * FROM tbl_users WHERE status = ?", [
    "active",
]);
```

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm test -- --coverage
```

## 📝 Logging

Logs are stored in the `logs/` directory:

- `combined.log` - All logs
- `error.log` - Error logs only
- `exceptions.log` - Uncaught exceptions
- `rejections.log` - Unhandled promise rejections

```javascript
const logger = require("./config/logger");

logger.info("Information message");
logger.warn("Warning message");
logger.error("Error message", { error: err.message });
```

## 🔒 Security Best Practices

1. **Set strong JWT secret** in production
2. **Use HTTPS** in production
3. **Enable rate limiting** (already configured)
4. **Validate all inputs** using ValidationHelper
5. **Use parameterized queries** (already implemented in db helpers)
6. **Set NODE_ENV=production** in production
7. **Keep dependencies updated**: `npm audit fix`

## 🚀 Deployment

### Using PM2 (Recommended)

```bash
# Install PM2
npm install -g pm2

# Start application
pm2 start server.js --name "express-backend"

# Monitor
pm2 monit

# View logs
pm2 logs

# Restart
pm2 restart express-backend

# Stop
pm2 stop express-backend
```

### Environment Setup

```bash
# Production
export NODE_ENV=production
export JWT_SECRET=your-very-secure-secret-key
export DB_PASSWORD=your-secure-password
```

## 🐛 Troubleshooting

### Database Connection Issues

```bash
# Check MySQL is running
mysql -u root -p

# Test connection
node -e "require('./config/database').getConnection().then(() => console.log('Connected')).catch(console.error)"
```

### Port Already in Use

```bash
# Change PORT in .env
PORT=3001
```

### Module Not Found Errors

```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## 📚 Comparison with Laravel

| Laravel                 | Express.js                    |
| ----------------------- | ----------------------------- |
| `routes/api.php`        | `routes/SystemName/routes.js` |
| `app/Http/Controllers/` | `controllers/`                |
| `app/Helpers/`          | `helpers/`                    |
| `app/Http/Middleware/`  | `middleware/`                 |
| `config/database.php`   | `config/database.js`          |
| `.env`                  | `.env`                        |
| `php artisan serve`     | `npm run dev`                 |
| Eloquent ORM            | Custom DB helpers             |
| Laravel Sanctum         | JWT (jsonwebtoken)            |

## 🤝 Contributing

1. Create a new branch for your feature
2. Follow the existing code structure
3. Add tests for new features
4. Update documentation

## 📄 License

MIT

## 🆘 Support

For issues and questions, please refer to the documentation or create an issue in the repository.

---

**Converted from Laravel by:** Antigravity AI  
**Version:** 1.0.0  
**Last Updated:** February 2, 2026
