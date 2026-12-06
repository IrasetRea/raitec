
const mensajes = {
  400: 'Bad request',
  401: 'Unauthorized',
  409: 'Conflict',
}

function errorHandler(err, req, res, next) {
if(err.name === 'CastError'){//condicion para evitar ID's duplicados
    err.statusCode = 400;
    err.message = 'datos invalidos';
  }

if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {//condicion para evitar token que ya expiro o que no es valido
    err.statusCode = 401;
    err.message = 'credenciales invalidas';
  }

if (err.code === 11000) {//el codigo 11000 es un valor devuelto por mongoose cuando se intenta insertar un registro que ya existe
    err.statusCode = 409;
    err.message = 'El registro ya existe';
  }

const statusCode = err.statusCode || 500;//si no se especifica un codigo de error, se asigna 500 por defecto
  const message = err.message || mensajes[statusCode] || 'Internal server error';

  res.status(statusCode).json({
    ok: false,
    status: statusCode,
    mensaje: message,
    ...(err.detalles && { detalles: err.detalles }),
  });
}

module.exports = errorHandler;



