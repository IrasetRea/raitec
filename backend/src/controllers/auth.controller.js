const authService = require('../services/auth.service');
const usuarioService = require('../services/usuario.service');

// POST /api/v1/auth/registro
async function registrar(req, res) {
  const resultado = await authService.registrar(req.body);
  res.status(201).json(resultado);
}

// POST /api/v1/auth/login
async function login(req, res) {
  const resultado = await authService.login(req.body);
  res.json(resultado);
}

// GET /api/v1/auth/me  (con sesión)
// El frontend lo usa al recargar la página para saber quién está conectado
async function perfil(req, res) {
  const usuario = await usuarioService.obtenerPorId(req.user.id);
  res.json(usuario);
}

module.exports = { registrar, login, perfil };
