const rateLimit = require("express-rate-limit");

/**
 * Rate limiter for authentication and password endpoints to deter brute-force attacks.
 */
const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 40,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message:
      "Too many authentication attempts from this IP. Please try again in 15 minutes.",
  },
});

module.exports = { authRateLimiter };
