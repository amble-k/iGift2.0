const notFoundHandler = (req, res, next) => {
  const error = new Error('未找到请求的资源');
  error.status = 404;
  next(error);
};

const errorHandler = (error, req, res, next) => {
  const statusCode = error.status || 500;
  const response = {
    message: error.message || '服务器内部错误',
  };

  if (error.details) {
    response.details = error.details;
  }

  // eslint-disable-next-line no-console
  if (statusCode >= 500) {
    console.error('Unexpected error:', error);
  }

  res.status(statusCode).json(response);
  next();
};

module.exports = {
  notFoundHandler,
  errorHandler,
};
