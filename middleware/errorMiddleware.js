const errorMiddleware = (err, req, res, next) => {
  const statusCode =
    err.name === "CastError" || err.name === "ValidationError"
      ? 400
      : err.statusCode || 500;

  res.status(statusCode).json({
    status: "error",
    message: err.message,
  });
};

module.exports = errorMiddleware;
