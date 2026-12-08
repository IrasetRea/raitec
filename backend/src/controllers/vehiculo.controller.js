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
    const propietario = req.user?.id || req.body.propietario;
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
    const vehiculo = await vehiculoService.actualizarVehiculo(req.params.id, req.body);
    res.json(vehiculo);
  } catch (err) {
    next(err);
  }
}

async function eliminar(req, res, next) {
  try {
    const resultado = await vehiculoService.eliminarVehiculo(req.params.id);
    res.json(resultado);
  } catch (err) {
    next(err);
  }
}

module.exports = { listar, obtenerPorId, crear, actualizar, eliminar };