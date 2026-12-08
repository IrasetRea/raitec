const usuarioService = require('../services/usuario.service');

// GET /api/v1/usuarios
async function listar(req, res) {
  res.json(await usuarioService.listar(req.query));
}

// GET /api/v1/usuarios/:id
async function obtenerPorId(req, res) {
  res.json(await usuarioService.obtenerPorId(req.params.id));
}

// PATCH /api/v1/usuarios/:id  (con sesión, solo tu cuenta)
async function actualizar(req, res) {
  res.json(await usuarioService.actualizar(req.params.id, req.body, req.user.id));
}

// DELETE /api/v1/usuarios/:id  (con sesión, solo tu cuenta)
async function eliminar(req, res) {
  res.json(await usuarioService.eliminar(req.params.id, req.user.id));
}

module.exports = { listar, obtenerPorId, actualizar, eliminar };
