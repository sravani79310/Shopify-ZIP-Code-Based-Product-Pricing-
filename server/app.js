const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

const pricingRoutes = require('./routes/pricing');

const app = express();
const PORT = process.env.PORT || 5000;

// 1. Request Tracing Middleware
app.use((req, res, next) => {
  req.id = req.headers['x-request-id'] || uuidv4();
  res.setHeader('X-Request-Id', req.id);
  next();
});

// 2. Structured JSON Logging Middleware
app.use((req, res, next) => {
  const start = Date.now();
  
  // Log request initialization
  console.log(JSON.stringify({
    timestamp: new Date().toISOString(),
    traceId: req.id,
    level: "INFO",
    event: "request_received",
    method: req.method,
    url: req.originalUrl,
    ip: req.ip,
    userAgent: req.get('User-Agent')
  }));

  // Log response completion
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(JSON.stringify({
      timestamp: new Date().toISOString(),
      traceId: req.id,
      level: res.statusCode >= 400 ? "WARN" : "INFO",
      event: "request_processed",
      method: req.method,
      url: req.originalUrl,
      status: res.statusCode,
      durationMs: duration
    }));
  });

  next();
});

// 3. CORS Configuration
const allowedOrigins = process.env.ALLOWED_ORIGINS 
  ? process.env.ALLOWED_ORIGINS.split(',') 
  : ['*'];

app.use(cors({
  origin: (origin, callback) => {
    // If no origin (like mobile apps, curl) or wildcard allowed
    if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  }
}));

// Body parsing
app.use(express.json());

// 4. Routes
app.use('/api/pricing', pricingRoutes);

// GET /api/health - Production Health Endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    status: "healthy",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    env: process.env.NODE_ENV || "development",
    traceId: req.id
  });
});

// 5. Centralized Error Handling Middleware
app.use((err, req, res, next) => {
  const traceId = req.id || 'N/A';
  
  console.error(JSON.stringify({
    timestamp: new Date().toISOString(),
    traceId: traceId,
    level: "ERROR",
    event: "unhandled_error",
    error: err.message,
    stack: err.stack
  }));

  const statusCode = err.message === 'Not allowed by CORS' ? 403 : 500;
  res.status(statusCode).json({
    success: false,
    error: err.message || "Internal server error.",
    traceId: traceId
  });
});

app.listen(PORT, () => {
  console.log(JSON.stringify({
    timestamp: new Date().toISOString(),
    level: "INFO",
    event: "server_started",
    message: `ZIP Code Pricing Backend listening on port ${PORT}`,
    port: PORT,
    env: process.env.NODE_ENV || "development"
  }));
});

module.exports = app;
