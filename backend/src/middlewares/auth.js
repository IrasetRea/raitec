const jwt = require('jsonwebtoken');
const Usuario = require('../models/usuario.model');
const httpError = require('../utils/httpError');

// Revisa el token "Authorization: Bearer <token>".
// Si es válido, deja al usuario en req.user; si no, responde 401.
async function requireAuth(req, res, next) {
  const [tipo, token] = (req.headers.authorization || '').split(' ');

  if (tipo !== 'Bearer' || !token) {
    return next(httpError(401, 'Debes iniciar sesión'));
  }

  // Si el token es falso o ya expiró, jwt.verify lanza un error
  // y el errorHandler lo convierte en 401
  const payload = jwt.verify(token, process.env.JWT_SECRET);

  const usuario = await Usuario.findById(payload.id);
  if (!usuario) {
    return next(httpError(401, 'La sesión ya no es válida'));
  }

  req.user = { id: String(usuario._id), nombre: usuario.nombre };
  next();
}

module.exports = requireAuth;
