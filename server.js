require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
const logger = require("./config/logger");
const db = require("./config/database");

// Import routes
const systemNameRoutes = require("./routes/SystemName/routes");

const app = express();
const PORT = process.env.PORT || 3000;

// Security Middleware
app.use(helmet());

// CORS Configuration
app.use(
    cors({
        origin: process.env.CORS_ORIGIN || "*",
        credentials: true,
    }),
);

// Rate Limiting
const limiter = rateLimit({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
    message: {
        status: "fail",
        message: "Too many requests from this IP, please try again later.",
    },
});
app.use("/api/", limiter);

// Body Parser Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging Middleware
if (process.env.NODE_ENV === "development") {
    app.use(morgan("dev"));
}

// Request logging
app.use((req, res, next) => {
    logger.info(`${req.method} ${req.path}`, {
        ip: req.ip,
        userAgent: req.get("user-agent"),
    });
    next();
});

// Health Check Route
app.get("/health", (req, res) => {
    res.json({
        status: "success",
        message: "Server is running",
        timestamp: new Date().toISOString(),
    });
});

// API Routes
app.use("/api/system-name", systemNameRoutes);

// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        status: "fail",
        message: "Route not found",
    });
});

// Global Error Handler
app.use((err, req, res, next) => {
    logger.error("Unhandled Error", {
        error: err.message,
        stack: err.stack,
        path: req.path,
    });

    res.status(err.status || 500).json({
        status: "error",
        message:
            process.env.NODE_ENV === "development"
                ? err.message
                : "Internal server error",
        ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
    });
});

// Start Server
app.listen(PORT, () => {
    logger.info(
        `Server running on port ${PORT} in ${process.env.NODE_ENV} mode`,
    );

    // Test database connection
    db.getConnection()
        .then((connection) => {
            logger.info("Database connected successfully");
            connection.release();
        })
        .catch((err) => {
            logger.error("Database connection failed", { error: err.message });
        });
});

// Graceful Shutdown
process.on("SIGTERM", () => {
    logger.info("SIGTERM signal received: closing HTTP server");
    db.end();
    process.exit(0);
});

module.exports = app;
