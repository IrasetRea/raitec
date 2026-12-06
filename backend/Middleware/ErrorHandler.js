
function notFound(req, res){
    res.status(404).json({message: `Ruta ${req.originalUrl} no encontrada`});

}

function errorHandler(err, req, res, next) {
  if (err.name === 'CastError') {
    err.statusCode = 400;
    err.message = 'Bad Request';
  }

  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    err.statusCode = 401;
    err.message = 'Credenciales invalidas';
  }

  if (err.code === 11000) {
    err.statusCode = 409;
    err.message = 'El registro ya existe';
  }

  const statusCode = err.statusCode || err.status || 500;
  const message = err.message || 'Error interno del servidor';

  res.status(statusCode).json({
    ok: false,
    status: statusCode,
    mensaje: message,
  });
}

module.exports = { notFound, errorHandler };