
function errorHandler(error, req, res, next) {
  console.error("NEXORA API Error:", error.message);

  if (res.headersSent) {
    return next(error);
  }

  const status = Number(error.status) || 500;

  res.status(status).json({
    success: false,
    message: status >= 500
      ? "An internal server error occurred."
      : error.message
  });
}

module.exports = errorHandler;
