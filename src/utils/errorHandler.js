// Middleware d'erreurs simple qui masque les détails sensibles
module.exports = function errorHandler(err, req, res, _next) {
  // eslint-disable-next-line no-console
  console.error(err);
  const status = err.status || 500;
  const message = status >= 500 ? 'Internal server error' : err.message || 'Error';
  res.status(status).json({ message, code: status });
};


