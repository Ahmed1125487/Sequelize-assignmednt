export const globalErrorHandling = (error, req, res, next) => {
  const status =
    error.cause?.status ??
    (error.name?.startsWith("Sequelize") ? 400 : 500);

  return res.status(status).json({
    message: error.message || "server error",
  });
};