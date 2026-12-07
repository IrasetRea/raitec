const mongoose = require('mongoose');
const Reserva = require('../models/reserva');
const Usuario = require('../models/Usuario');
const httpError = require('../utils/httpError');

const PASAJERO_FIELDS = 'nombre numeroControl correo telefono carrera calificacionPromedio totalCalificaciones';

async function obtenerTodas(filtros = {}) {
  const query = Reserva.find(filtros)
    .populate('pasajero', PASAJERO_FIELDS)
    .sort({ createdAt: -1 });

  if (mongoose.models.Viaje) {
    query.populate('viaje');
  }

  return await query;
}

async function obtenerPorId(id) {
  const query = Reserva.findById(id).populate('pasajero', PASAJERO_FIELDS);

  if (mongoose.models.Viaje) {
    query.populate('viaje');
  }

  const reserva = await query;
  if (!reserva) {
    throw httpError(404, 'Reserva no encontrada');
  }
  return reserva;
}

async function crear(datos) {
  const { viaje: viajeId, pasajero: pasajeroId } = datos;

  const [viajeExiste, pasajeroExiste] = await Promise.all([
    mongoose.connection.collection('viajes').findOne({
      _id: new mongoose.Types.ObjectId(viajeId),
    }),
    Usuario.findById(pasajeroId),
  ]);

  if (!viajeExiste) {
    throw httpError(404, 'El viaje especificado no existe');
  }

  if (!pasajeroExiste) {
    throw httpError(404, 'El pasajero especificado no existe');
  }

  const nuevaReserva = await Reserva.create(datos);
  return await obtenerPorId(nuevaReserva._id);
}

async function actualizar(id, datos) {
  const query = Reserva.findByIdAndUpdate(id, datos, {
    new: true,
    runValidators: true,
  }).populate('pasajero', PASAJERO_FIELDS);

  if (mongoose.models.Viaje) {
    query.populate('viaje');
  }

  const reservaActualizada = await query;
  if (!reservaActualizada) {
    throw httpError(404, 'Reserva no encontrada');
  }
  return reservaActualizada;
}

async function eliminar(id) {
  const reservaEliminada = await Reserva.findByIdAndDelete(id);
  if (!reservaEliminada) {
    throw httpError(404, 'Reserva no encontrada');
  }
  return reservaEliminada;
}

module.exports = {
  obtenerTodas,
  obtenerPorId,
  crear,
  actualizar,
  eliminar,
};