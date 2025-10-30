// config/server.config.js - Advanced Server Configuration

const rateLimit = require('express-rate-limit');

// ==================== RATE LIMITING ====================

// General API rate limiter
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  skip: (req) => {
    // Skip rate limiting for health checks
    return req.path === '/api/health';
  },
});

// Post creation rate limiter (stricter)
const postLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 20, // max 20 posts per hour
  message: 'You have exceeded the posting limit. Try again after 1 hour.',
});

// Login attempt rate limiter
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // max 5 login attempts
  message: 'Too many login attempts, please try again after 15 minutes.',
  skipSuccessfulRequests: true, // don't count successful requests
});

// ==================== REQUEST VALIDATION ====================

const validateUsername = (req, res, next) => {
  const { username } = req.body;

  if (!username) {
    return res.status(400).json({ error: 'Username is required' });
  }

  if (username.length < 3 || username.length > 30) {
    return res.status(400).json({ error: 'Username must be 3-30 characters' });
  }

  if (!/^[a-zA-Z0-9_]+$/.test(username)) {
    return res.status(400).json({
      error: 'Username can only contain letters, numbers, and underscores',
    });
  }

  next();
};

const validatePostContent = (req, res, next) => {
  const { content } = req.body;

  if (!content) {
    return res.status(400).json({ error: 'Post content is required' });
  }

  if (content.trim().length === 0) {
    return res.status(400).json({ error: 'Post cannot be empty' });
  }

  if (content.length > 280) {
    return res.status(400).json({ error: 'Post exceeds 280 character limit' });
  }

  next();
};

const validateEmail = (req, res, next) => {
  const { email } = req.body;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  next();
};

// ==================== LOGGING ====================

const logger = {
  info: (message) => {
    console.log(`[INFO] ${new Date().toISOString()} - ${message}`);
  },
  error: (message, error = '') => {
    console.error(
      `[ERROR] ${new Date().toISOString()} - ${message}`,
      error ? `\n${error}` : ''
    );
  },
  warn: (message) => {
    console.warn(`[WARN] ${new Date().toISOString()} - ${message}`);
  },
  debug: (message) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`[DEBUG] ${new Date().toISOString()} - ${message}`);
    }
  },
};

// ==================== RESPONSE HELPERS ====================

const sendSuccess = (res, data, message = 'Success', statusCode = 200) => {
  res.status(statusCode).json({
    success: true,
    message,
    data,
    timestamp: new Date(),
  });
};

const sendError = (res, message, statusCode = 400, details = null) => {
  res.status(statusCode).json({
    success: false,
    message,
    ...(details && { details }),
    timestamp: new Date(),
  });
};

// ==================== TOKEN UTILITIES ====================

const tokenUtils = {
  generateToken: (payload, secret, expiresIn = '24h') => {
    const jwt = require('jsonwebtoken');
    return jwt.sign(payload, secret, { expiresIn });
  },

  verifyToken: (token, secret) => {
    const jwt = require('jsonwebtoken');
    try {
      return jwt.verify(token, secret);
    } catch (error) {
      throw new Error('Token verification failed');
    }
  },

  decodeToken: (token) => {
    const jwt = require('jsonwebtoken');
    return jwt.decode(token);
  },
};

// ==================== PASSWORD UTILITIES ====================

const passwordUtils = {
  hashPassword: async (password) => {
    const bcrypt = require('bcrypt');
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash(password, salt);
  },

  comparePassword: async (password, hash) => {
    const bcrypt = require('bcrypt');
    return await bcrypt.compare(password, hash);
  },

  generateSecurePassword: () => {
    const chars =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%';
    let password = '';
    for (let i = 0; i < 16; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
  },
};

// ==================== EMAIL UTILITIES ====================

const emailUtils = {
  sendWelcomeEmail: async (email, username) => {
    // Implementation for sending emails
    logger.info(`Welcome email queued for ${email}`);
  },

  sendVerificationEmail: async (email, token) => {
    // Implementation for sending verification emails
    logger.info(`Verification email queued for ${email}`);
  },

  sendPasswordResetEmail: async (email, resetToken) => {
    // Implementation for sending password reset emails
    logger.info(`Password reset email queued for ${email}`);
  },
};

// ==================== DATA SANITIZATION ====================

const sanitize = {
  text: (text) => {
    if (!text) return '';
    return text
      .replace(/[<>]/g, '') // Remove HTML tags
      .trim();
  },

  username: (username) => {
    if (!username) return '';
    return username
      .toLowerCase()
      .replace(/[^a-z0-9_]/g, '')
      .trim();
  },

  email: (email) => {
    if (!email) return '';
    return email.toLowerCase().trim();
  },
};

// ==================== ERROR HANDLER MIDDLEWARE ====================

const errorHandler = (err, req, res, next) => {
  logger.error('Unhandled error:', err.message);

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    return sendError(res, 'Invalid token', 401);
  }

  if (err.name === 'TokenExpiredError') {
    return sendError(res, 'Token expired', 401);
  }

  // Validation errors
  if (err.name === 'ValidationError') {
    return sendError(res, 'Validation failed', 400, err.details);
  }

  // Default error
  sendError(
    res,
    process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message,
    500
  );
};

// ==================== REQUEST LOGGING MIDDLEWARE ====================

const requestLogger = (req, res, next) => {
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;
    const status = res.statusCode;
    const method = req.method;
    const path = req.path;

    if (status >= 500) {
      logger.error(`${method} ${path} - ${status} (${duration}ms)`);
    } else if (status >= 400) {
      logger.warn(`${method} ${path} - ${status} (${duration}ms)`);
    } else {
      logger.info(`${method} ${path} - ${status} (${duration}ms)`);
    }
  });

  next();
};

// ==================== EXPORTS ====================

module.exports = {
  // Rate limiters
  apiLimiter,
  postLimiter,
  loginLimiter,

  // Validators
  validateUsername,
  validatePostContent,
  validateEmail,

  // Utilities
  logger,
  tokenUtils,
  passwordUtils,
  emailUtils,
  sanitize,

  // Helpers
  sendSuccess,
  sendError,

  // Middleware
  errorHandler,
  requestLogger,
};
