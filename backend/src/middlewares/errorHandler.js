// Ruta que no existe: 404
function notFound(req, res) {
  res.status(404).json({
    ok: false,
    status: 404,
    message: `Ruta ${req.originalUrl} no encontrada`,
  });
}

// Manejador central: todos los errores responden JSON con el código correcto
function errorHandler(err, req, res, next) {
  if (err.name === 'CastError') {
    err.statusCode = 400;
    err.message = 'El id no tiene un formato válido';
  }

  if (err.name === 'ValidationError') {
    err.statusCode = 400;
    err.message = Object.values(err.errors).map((e) => e.message).join(', ');
  }

  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    err.statusCode = 401;
    err.message = 'Sesión inválida o expirada';
  }

  if (err.code === 11000) {
    const campo = Object.keys(err.keyValue || {})[0] || 'registro';
    err.statusCode = 409;
    err.message = `Ya existe un registro con ese ${campo}`;
  }

  if (err.type === 'entity.parse.failed') {
    err.statusCode = 400;
    err.message = 'El cuerpo de la petición no es un JSON válido';
  }

  const statusCode = err.statusCode || err.status || 500;
  const message = statusCode === 500 ? 'Error interno del servidor' : err.message;

  if (statusCode === 500) console.error(err);

  res.status(statusCode).json({
    ok: false,
    status: statusCode,
    message,
  });
}

module.exports = { notFound, errorHandler };
