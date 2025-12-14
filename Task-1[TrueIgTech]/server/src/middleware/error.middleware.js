export function notFoundHandler(_req, res) {
  res.status(404).json({ message: 'Resource not found' });
}

export function errorHandler(err, _req, res, _next) {
  console.error(err);

  const status = err.status || 500;
  const message = err.message || 'Something went wrong';

  res.status(status).json({ message });
}
