const mongoose = require('mongoose');
const Viaje = require('../models/viaje.model');
const Vehiculo = require('../models/vehiculo.model');
const Usuario = require('../models/usuario.model');
const httpError = require('../utils/httpError');
const { diaDelViaje, hoyLocal, salidaYaPaso } = require('../utils/fechas');

function validarId(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw httpError(400, 'ID de viaje inválido');
  }
}

function escaparRegex(texto) {
  return texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

async function listarViajes(query = {}) {
  const filtro = {};

  if (query.destino) {
    filtro.destino = { $regex: escaparRegex(query.destino.trim()), $options: 'i' };
  }
  if (query.origen) {
    filtro.origen = { $regex: escaparRegex(query.origen.trim()), $options: 'i' };
  }
  if (query.fecha) {
    const inicio = new Date(`${query.fecha}T00:00:00.000Z`);
    const fin = new Date(`${query.fecha}T23:59:59.999Z`);
    if (!Number.isNaN(inicio.getTime())) {
      filtro.fecha = { $gte: inicio, $lte: fin };
    }
  }
  if (query.horaInicio || query.horaFin) {
    filtro.horaSalida = {};
    if (query.horaInicio) filtro.horaSalida.$gte = query.horaInicio;
    if (query.horaFin) filtro.horaSalida.$lte = query.horaFin;
  }
  if (query.precioMax !== undefined && query.precioMax !== '') {
    filtro.precio = { $lte: Number(query.precioMax) };
  }
  if (query.soloDisponibles === 'true') {
    filtro.lugaresDisponibles = { $gt: 0 };
    filtro.estado = 'programado';
  } else if (query.estado) {
    filtro.estado = query.estado;
  }
  if (query.conductor) {
    if (!mongoose.Types.ObjectId.isValid(query.conductor)) {
      throw httpError(400, 'ID de conductor inválido');
    }
    filtro.conductor = query.conductor;
  }

  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(query.limit) || 10));
  const skip = (page - 1) * limit;

  const [data, total] = await Promise.all([
    Viaje.find(filtro)
      .populate('conductor', 'nombre telefono carrera calificacionPromedio')
      .populate('vehiculo', 'marca modelo color placas numeroAsientos')
      .sort({ fecha: 1, horaSalida: 1 })
      .skip(skip)
      .limit(limit),
    Viaje.countDocuments(filtro),
  ]);

  return {
    data,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit) || 1,
    },
  };
}

async function obtenerViajePorId(id) {
  validarId(id);
  const viaje = await Viaje.findById(id)
    .populate('conductor', 'nombre telefono carrera calificacionPromedio')
    .populate('vehiculo', 'marca modelo color placas numeroAsientos');

  if (!viaje) {
    throw httpError(404, 'Viaje no encontrado');
  }
  return viaje;
}

async function crearViaje(datos) {
  if (!mongoose.Types.ObjectId.isValid(datos.conductor)) {
    throw httpError(400, 'ID de conductor inválido');
  }
  if (!mongoose.Types.ObjectId.isValid(datos.vehiculo)) {
    throw httpError(400, 'ID de vehículo inválido');
  }

  const [conductor, vehiculo] = await Promise.all([
    Usuario.findById(datos.conductor),
    Vehiculo.findById(datos.vehiculo),
  ]);

  if (!conductor) {
    throw httpError(404, 'El usuario conductor no existe');
  }
  if (!vehiculo) {
    throw httpError(404, 'El vehículo no existe');
  }
  if (String(vehiculo.propietario) !== String(datos.conductor)) {
    throw httpError(409, 'Solo puedes publicar viajes con un vehículo propio');
  }
  if (datos.lugaresDisponibles > vehiculo.numeroAsientos) {
    throw httpError(400, 'Los lugares disponibles no pueden superar los asientos del vehículo');
  }
  if (salidaYaPaso(datos.fecha, datos.horaSalida)) {
    throw httpError(400, 'La fecha y hora de salida ya pasaron; elige una fecha futura');
  }

  const nuevo = await Viaje.create(datos);
  return obtenerViajePorId(nuevo._id);
}

async function actualizarViaje(id, datos, usuarioId) {
  validarId(id);
  const viaje = await Viaje.findById(id);
  if (!viaje) {
    throw httpError(404, 'Viaje no encontrado');
  }
  if (usuarioId && String(viaje.conductor) !== String(usuarioId)) {
    throw httpError(403, 'Solo el conductor puede editar este viaje');
  }

  if (viaje.estado !== 'programado') {
    throw httpError(409, 'Solo se pueden editar viajes programados');
  }
  if ((datos.fecha || datos.horaSalida) &&
      salidaYaPaso(datos.fecha || viaje.fecha, datos.horaSalida || viaje.horaSalida)) {
    throw httpError(400, 'La fecha y hora de salida ya pasaron; elige una fecha futura');
  }

  if (datos.vehiculo) {
    const vehiculo = await Vehiculo.findById(datos.vehiculo);
    if (!vehiculo) {
      throw httpError(404, 'El vehículo no existe');
    }
    if (String(vehiculo.propietario) !== String(viaje.conductor)) {
      throw httpError(409, 'El vehículo debe pertenecer al conductor del viaje');
    }
  }

  Object.assign(viaje, datos);
  await viaje.save();
  return obtenerViajePorId(viaje._id);
}

async function cambiarEstadoViaje(id, nuevoEstado, usuarioId) {
  validarId(id);
  const viaje = await Viaje.findById(id);
  if (!viaje) {
    throw httpError(404, 'Viaje no encontrado');
  }
  if (usuarioId && String(viaje.conductor) !== String(usuarioId)) {
    throw httpError(403, 'Solo el conductor puede cambiar el estado de este viaje');
  }

  if (['finalizado', 'cancelado'].includes(viaje.estado)) {
    throw httpError(409, `No se puede cambiar el estado de un viaje ${viaje.estado}`);
  }

  // Orden del viaje: programado -> en_curso -> finalizado (o programado -> cancelado)
  if (nuevoEstado === 'en_curso') {
    if (viaje.estado !== 'programado') {
      throw httpError(409, 'El viaje ya está en curso');
    }
    if (diaDelViaje(viaje.fecha) > hoyLocal()) {
      throw httpError(409, 'Solo puedes iniciar el viaje el día de la salida');
    }
  }
  if (nuevoEstado === 'finalizado' && viaje.estado !== 'en_curso') {
    throw httpError(409, 'Primero inicia el viaje; solo se puede finalizar un viaje en curso');
  }
  if (nuevoEstado === 'cancelado' && viaje.estado !== 'programado') {
    throw httpError(409, 'Solo se puede cancelar un viaje que todavía no inicia');
  }

  viaje.estado = nuevoEstado;
  await viaje.save();

  if (nuevoEstado === 'cancelado' && mongoose.models.Reserva) {
    await mongoose.models.Reserva.updateMany(
      { viaje: id, estado: 'activa' },
      { estado: 'cancelada' }
    );
  }

  if (nuevoEstado === 'finalizado' && mongoose.models.Reserva) {
    await mongoose.models.Reserva.updateMany(
      { viaje: id, estado: 'activa' },
      { estado: 'completada' }
    );
  }

  return obtenerViajePorId(viaje._id);
}

async function eliminarViaje(id, usuarioId) {
  validarId(id);
  const viaje = await Viaje.findById(id);
  if (!viaje) {
    throw httpError(404, 'Viaje no encontrado');
  }
  if (usuarioId && String(viaje.conductor) !== String(usuarioId)) {
    throw httpError(403, 'Solo el conductor puede eliminar este viaje');
  }

  if (mongoose.models.Reserva) {
    const reservasActivas = await mongoose.models.Reserva.countDocuments({
      viaje: id,
      estado: 'activa',
    });
    if (reservasActivas > 0) {
      throw httpError(409, 'No se puede eliminar un viaje con reservas activas');
    }
  }

  await viaje.deleteOne();
  return { mensaje: 'Viaje eliminado correctamente' };
}

module.exports = {
  listarViajes,
  obtenerViajePorId,
  crearViaje,
  actualizarViaje,
  cambiarEstadoViaje,
  eliminarViaje,
};