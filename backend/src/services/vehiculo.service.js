const mongoose = require('mongoose');
const Vehiculo = require('../models/vehiculo.model');
const Usuario = require('../models/usuario.model');
const Viaje = require('../models/viaje.model');
const httpError = require('../utils/httpError');

function validarId(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw httpError(400, 'ID de vehículo inválido');
  }
}

async function listarVehiculos(query = {}) {
  const filtro = {};
  if (query.propietario) {
    if (!mongoose.Types.ObjectId.isValid(query.propietario)) {
      throw httpError(400, 'ID de propietario inválido');
    }
    filtro.propietario = query.propietario;
  }

  return Vehiculo.find(filtro)
    .populate('propietario', 'nombre correo telefono carrera')
    .sort({ createdAt: -1 });
}

async function obtenerVehiculoPorId(id) {
  validarId(id);
  const vehiculo = await Vehiculo.findById(id).populate(
    'propietario',
    'nombre correo telefono carrera'
  );
  if (!vehiculo) {
    throw httpError(404, 'Vehículo no encontrado');
  }
  return vehiculo;
}

async function crearVehiculo(datos) {
  if (!mongoose.Types.ObjectId.isValid(datos.propietario)) {
    throw httpError(400, 'ID de propietario inválido');
  }

  const usuarioExiste = await Usuario.findById(datos.propietario);
  if (!usuarioExiste) {
    throw httpError(404, 'El usuario propietario no existe');
  }

  const placasExiste = await Vehiculo.findOne({ placas: datos.placas.toUpperCase() });
  if (placasExiste) {
    throw httpError(409, 'Ya existe un vehículo registrado con esas placas');
  }

  const nuevo = await Vehiculo.create(datos);
  return nuevo.populate('propietario', 'nombre correo telefono carrera');
}

async function actualizarVehiculo(id, datos, usuarioId) {
  validarId(id);
  const vehiculo = await Vehiculo.findById(id);
  if (!vehiculo) {
    throw httpError(404, 'Vehículo no encontrado');
  }
  if (usuarioId && String(vehiculo.propietario) !== String(usuarioId)) {
    throw httpError(403, 'Solo el dueño puede editar este vehículo');
  }

  if (datos.placas && datos.placas.toUpperCase() !== vehiculo.placas) {
    const placasExiste = await Vehiculo.findOne({ placas: datos.placas.toUpperCase() });
    if (placasExiste) {
      throw httpError(409, 'Ya existe un vehículo registrado con esas placas');
    }
  }

  Object.assign(vehiculo, datos);
  await vehiculo.save();
  return vehiculo.populate('propietario', 'nombre correo telefono carrera');
}

async function eliminarVehiculo(id, usuarioId) {
  validarId(id);
  const vehiculo = await Vehiculo.findById(id);
  if (!vehiculo) {
    throw httpError(404, 'Vehículo no encontrado');
  }
  if (usuarioId && String(vehiculo.propietario) !== String(usuarioId)) {
    throw httpError(403, 'Solo el dueño puede eliminar este vehículo');
  }

  const viajesActivos = await Viaje.countDocuments({
    vehiculo: id,
    estado: { $in: ['programado', 'en_curso'] },
  });
  if (viajesActivos > 0) {
    throw httpError(409, 'No se puede eliminar un vehículo con viajes programados o en curso');
  }

  await vehiculo.deleteOne();
  return { mensaje: 'Vehículo eliminado correctamente' };
}

module.exports = {
  listarVehiculos,
  obtenerVehiculoPorId,
  crearVehiculo,
  actualizarVehiculo,
  eliminarVehiculo,
};