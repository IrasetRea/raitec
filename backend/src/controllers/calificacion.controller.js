const calificacionService = require('../services/calificacion.service');

// GET /api/v1/calificaciones
async function listar(req, res) {
  res.json(await calificacionService.listar(req.query));
}

// GET /api/v1/calificaciones/:id
async function obtenerPorId(req, res) {
  res.json(await calificacionService.obtenerPorId(req.params.id));
}

// POST /api/v1/calificaciones  (con sesión: el autor es quien inició sesión)
async function crear(req, res) {
  const calificacion = await calificacionService.crear(req.user.id, req.body);
  res.status(201).json(calificacion);
}

// PATCH /api/v1/calificaciones/:id  (con sesión, solo el autor)
async function actualizar(req, res) {
  res.json(await calificacionService.actualizar(req.params.id, req.body, req.user.id));
}

// DELETE /api/v1/calificaciones/:id  (con sesión, solo el autor)
async function eliminar(req, res) {
  res.json(await calificacionService.eliminar(req.params.id, req.user.id));
}

module.exports = { listar, obtenerPorId, crear, actualizar, eliminar };
