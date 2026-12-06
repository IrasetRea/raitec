// Crea un error con código HTTP para que lo responda el errorHandler
function httpError(statusCode, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

module.exports = httpError;
