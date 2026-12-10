const reservaService = require('../services/reserva.service');

// GET /api/v1/reservas
async function listar(req, res) {
  res.json(await reservaService.listar(req.query));
}

// GET /api/v1/reservas/:id
async function obtenerPorId(req, res) {
  res.json(await reservaService.obtenerPorId(req.params.id));
}

// POST /api/v1/reservas (con sesión: el pasajero es quien inició sesión)
async function crear(req, res) {
  const reserva = await reservaService.crear(req.user.id, req.body);
  res.status(201).json(reserva);
}

// PATCH /api/v1/reservas/:id body: { "estado": "cancelada" }
async function actualizar(req, res) {
  res.json(await reservaService.cancelar(req.params.id, req.user.id));
}

// DELETE /api/v1/reservas/:id
async function eliminar(req, res) {
  res.json(await reservaService.eliminar(req.params.id, req.user.id));
}

module.exports = { listar, obtenerPorId, crear, actualizar, eliminar };