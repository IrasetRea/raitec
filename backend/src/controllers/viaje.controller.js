const viajeService = require('../services/viaje.service');
const httpError = require('../utils/httpError');

async function listar(req, res, next) {
  try {
    const resultado = await viajeService.listarViajes(req.query);
    res.json(resultado);
  } catch (err) {
    next(err);
  }
}

async function obtenerPorId(req, res, next) {
  try {
    const viaje = await viajeService.obtenerViajePorId(req.params.id);
    res.json(viaje);
  } catch (err) {
    next(err);
  }
}

async function crear(req, res, next) {
  try {
    const conductor = req.user?.id || req.user?._id || req.body.conductor;
    if (!conductor) {
      return next(httpError(400, 'El conductor es obligatorio'));
    }
    const viaje = await viajeService.crearViaje({ ...req.body, conductor });
    res.status(201).json(viaje);
  } catch (err) {
    next(err);
  }
}

async function actualizar(req, res, next) {
  try {
    const usuarioId = req.user?.id || req.user?._id;
    const viaje = await viajeService.actualizarViaje(req.params.id, req.body, usuarioId);
    res.json(viaje);
  } catch (err) {
    next(err);
  }
}

async function cambiarEstado(req, res, next) {
  try {
    const usuarioId = req.user?.id || req.user?._id;
    const viaje = await viajeService.cambiarEstadoViaje(req.params.id, req.body.estado, usuarioId);
    res.json(viaje);
  } catch (err) {
    next(err);
  }
}

async function eliminar(req, res, next) {
  try {
    const usuarioId = req.user?.id || req.user?._id;
    const resultado = await viajeService.eliminarViaje(req.params.id, usuarioId);
    res.json(resultado);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listar,
  obtenerPorId,
  crear,
  actualizar,
  cambiarEstado,
  eliminar,
};