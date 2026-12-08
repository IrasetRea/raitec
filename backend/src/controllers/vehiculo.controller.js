const vehiculoService = require('../services/vehiculo.service');
const httpError = require('../utils/httpError');

async function listar(req, res, next) {
  try {
    const vehiculos = await vehiculoService.listarVehiculos(req.query);
    res.json(vehiculos);
  } catch (err) {
    next(err);
  }
}

async function obtenerPorId(req, res, next) {
  try {
    const vehiculo = await vehiculoService.obtenerVehiculoPorId(req.params.id);
    res.json(vehiculo);
  } catch (err) {
    next(err);
  }
}

async function crear(req, res, next) {
  try {
    const propietario = req.user?.id || req.user?._id || req.body.propietario;
    if (!propietario) {
      return next(httpError(400, 'El propietario es obligatorio'));
    }
    const vehiculo = await vehiculoService.crearVehiculo({ ...req.body, propietario });
    res.status(201).json(vehiculo);
  } catch (err) {
    next(err);
  }
}

async function actualizar(req, res, next) {
  try {
    const usuarioId = req.user?.id || req.user?._id;
    const vehiculo = await vehiculoService.actualizarVehiculo(req.params.id, req.body, usuarioId);
    res.json(vehiculo);
  } catch (err) {
    next(err);
  }
}

async function eliminar(req, res, next) {
  try {
    const usuarioId = req.user?.id || req.user?._id;
    const resultado = await vehiculoService.eliminarVehiculo(req.params.id, usuarioId);
    res.json(resultado);
  } catch (err) {
    next(err);
  }
}

module.exports = { listar, obtenerPorId, crear, actualizar, eliminar };