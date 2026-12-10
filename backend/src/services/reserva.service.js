const mongoose = require('mongoose');
const Reserva = require('../models/reserva.model');
const Viaje = require('../models/viaje.model');
const httpError = require('../utils/httpError');

const POPULATE = [
  { path: 'pasajero', select: 'nombre carrera telefono calificacionPromedio' },
  {
    path: 'viaje',
    select: 'origen destino fecha horaSalida precio lugaresDisponibles estado conductor vehiculo',
    populate: [
      { path: 'conductor', select: 'nombre carrera telefono calificacionPromedio' },
      { path: 'vehiculo', select: 'marca modelo color placas' },
    ],
  },
];

function validarId(id, nombre = 'reserva') {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw httpError(400, `ID de ${nombre} inválido`);
  }
}

// GET /reservas?pasajero=&viaje=&estado=&page=&limit=
async function listar(query = {}) {
  const filtro = {};

  if (query.pasajero) {
    validarId(query.pasajero, 'pasajero');
    filtro.pasajero = query.pasajero;
  }
  if (query.viaje) {
    validarId(query.viaje, 'viaje');
    filtro.viaje = query.viaje;
  }
  if (query.estado) {
    filtro.estado = query.estado;
  }

  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(query.limit) || 10));

  const [data, total] = await Promise.all([
    Reserva.find(filtro)
      .populate(POPULATE)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),
    Reserva.countDocuments(filtro),
  ]);

  return {
    data,
    pagination: { total, page, limit, totalPages: Math.ceil(total / limit) || 1 },
  };
}

async function obtenerPorId(id) {
  validarId(id);
  const reserva = await Reserva.findById(id).populate(POPULATE);
  if (!reserva) {
    throw httpError(404, 'Reserva no encontrada');
  }
  return reserva;
}

// apartar un lugar
async function crear(pasajeroId, { viaje: viajeId }) {
  const viaje = await Viaje.findById(viajeId);
  if (!viaje) {
    throw httpError(404, 'El viaje no existe');
  }
  if (String(viaje.conductor) === String(pasajeroId)) {
    throw httpError(409, 'No puedes reservar tu propio viaje');
  }
  if (viaje.estado !== 'programado') {
    throw httpError(409, 'Solo se pueden reservar viajes programados');
  }

  const ahora = new Date();
  const hoy = `${ahora.getFullYear()}-${String(ahora.getMonth() + 1).padStart(2, '0')}-${String(ahora.getDate()).padStart(2, '0')}`;
  const fechaViaje = new Date(viaje.fecha).toISOString().slice(0, 10);
  if (fechaViaje < hoy) {
    throw httpError(409, 'No puedes reservar un viaje cuya fecha ya pasó');
  }

  const yaReservado = await Reserva.exists({
    viaje: viajeId,
    pasajero: pasajeroId,
    estado: 'activa',
  });
  if (yaReservado) {
    throw httpError(409, 'Ya tienes una reserva activa en este viaje');
  }

  const actualizado = await Viaje.findOneAndUpdate(
    { _id: viajeId, estado: 'programado', lugaresDisponibles: { $gt: 0 } },
    { $inc: { lugaresDisponibles: -1 } },
    { new: true }
  );
  if (!actualizado) {
    throw httpError(409, 'El viaje ya no tiene lugares disponibles');
  }

  const reserva = await Reserva.create({ viaje: viajeId, pasajero: pasajeroId });
  return obtenerPorId(reserva._id);
}

// Cancelar: la reserva pasa a cancelada y el lugar se regresa al viaje
async function cancelar(id, usuarioActualId) {
  validarId(id);
  const reserva = await Reserva.findById(id);
  if (!reserva) {
    throw httpError(404, 'Reserva no encontrada');
  }

  const viaje = await Viaje.findById(reserva.viaje);
  const esPasajero = String(reserva.pasajero) === String(usuarioActualId);
  const esConductor = viaje && String(viaje.conductor) === String(usuarioActualId);

  if (!esPasajero && !esConductor) {
    throw httpError(403, 'Solo el pasajero o el conductor pueden cancelar esta reserva');
  }
  if (reserva.estado !== 'activa') {
    throw httpError(409, `La reserva ya está ${reserva.estado}`);
  }

  reserva.estado = 'cancelada';
  await reserva.save();

  if (viaje && viaje.estado === 'programado') {
    await Viaje.findByIdAndUpdate(viaje._id, { $inc: { lugaresDisponibles: 1 } });
  }

  return obtenerPorId(reserva._id);
}

// Solo se borran reservas que ya no están activas
async function eliminar(id, usuarioActualId) {
  validarId(id);
  const reserva = await Reserva.findById(id);
  if (!reserva) {
    throw httpError(404, 'Reserva no encontrada');
  }
  if (String(reserva.pasajero) !== String(usuarioActualId)) {
    throw httpError(403, 'Solo puedes eliminar tus propias reservas');
  }
  if (reserva.estado === 'activa') {
    throw httpError(409, 'Cancela la reserva antes de eliminarla');
  }

  await reserva.deleteOne();
  return { message: 'Reserva eliminada correctamente' };
}

module.exports = { listar, obtenerPorId, crear, cancelar, eliminar };