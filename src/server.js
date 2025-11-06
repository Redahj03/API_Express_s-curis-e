const express = require('express');
const dotenv = require('dotenv');
const helmet = require('helmet');
const morgan = require('morgan');
const cors = require('cors');
const { globalLimiter, loginLimiter } = require('./utils/rateLimiters');
const { connectMongo } = require('./utils/db');

dotenv.config();

const app = express();

// Security & parsers
app.use(helmet());
app.use(express.json());
app.use(morgan('dev'));

// CORS: à adapter avec votre front (origin exacte en prod)
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173', credentials: true }));

// Rate limit global
app.use(globalLimiter);

// Healthcheck
app.get('/api/status', (req, res) => {
  res.json({ status: 'ok' });
});

// Routes
app.use('/api/auth', loginLimiter, require('./routes/auth.routes'));
app.use('/api/recipes', require('./routes/recipes.routes'));
app.use('/api/ingredients', require('./routes/ingredients.routes'));
app.use('/api/comments', require('./routes/comments.routes'));

// Middleware d'erreurs centralisé
app.use(require('./utils/errorHandler'));

const port = Number(process.env.PORT || 3000);

connectMongo().then(() => {
  app.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`API listening on http://localhost:${port}`);
  });
}).catch((err) => {
  // eslint-disable-next-line no-console
  console.error('Failed to start server:', err);
  process.exit(1);
});


