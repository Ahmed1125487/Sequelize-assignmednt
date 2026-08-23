export const successResponse = (res, status = 200, body = {}) => {
  return res.status(status).json(body);
};