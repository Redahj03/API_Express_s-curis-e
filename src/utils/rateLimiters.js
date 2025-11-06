const rateLimit = require('express-rate-limit');

const globalLimiter = rateLimit({
  windowMs: 60_000, // 1 min
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});

// Limiteur dédié au login pour briser la force brute
const loginLimiter = rateLimit({
  windowMs: 15 * 60_000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
});

module.exports = { globalLimiter, loginLimiter };


