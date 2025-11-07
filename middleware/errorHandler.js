module.exports = (err, req, res, nest) => {
  console.error(err.stack);
  let statusCode = 500;
  let message = "Server Error";

  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((e) => e.message)
      .join(", ");
  }
  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid ID format";
  }
  if (err.status) {
    statusCode = err.status;
    message = err.message || message;
  }
  res.status(statusCode).json({
    success: false,
    error: message,
  });
};
