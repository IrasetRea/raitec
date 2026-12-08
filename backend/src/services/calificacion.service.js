const mongoose = require('mongoose');
const Calificacion = require('../models/calificacion.model');
const Usuario = require('../models/usuario.model');
const Viaje = require('../models/viaje.model');
const httpError = require('../utils/httpError');

const POPULATE = [
  { path: 'autor', select: 'nombre carrera' },
  { path: 'calificado', select: 'nombre carrera calificacionPromedio' },
  { path: 'viaje', select: 'origen destino fecha horaSalida estado' },
];

function validarId(id, nombre = 'calificación') {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw httpError(400, `ID de ${nombre} inválido`);
  }
}

// Participantes = el conductor + los pasajeros con reserva no cancelada
async function obtenerParticipantes(viaje) {
  const participantes = new Set([String(viaje.conductor)]);
  const Reserva = mongoose.models.Reserva;

  if (Reserva) {
    const reservas = await Reserva.find({ viaje: viaje._id, estado: { $ne: 'cancelada' } });
    reservas.forEach((r) => participantes.add(String(r.pasajero)));
  }
  return participantes;
}

// Vuelve a calcular el promedio y el total de calificaciones del usuario
async function recalcularPromedio(usuarioId) {
  const [resumen] = await Calificacion.aggregate([
    { $match: { calificado: new mongoose.Types.ObjectId(String(usuarioId)) } },
    { $group: { _id: null, promedio: { $avg: '$puntuacion' }, total: { $sum: 1 } } },
  ]);

  await Usuario.findByIdAndUpdate(usuarioId, {
    calificacionPromedio: resumen ? Math.round(resumen.promedio * 10) / 10 : 0,
    totalCalificaciones: resumen ? resumen.total : 0,
  });
}

// GET /calificaciones?calificado=&autor=&viaje=&page=&limit=
async function listar(query = {}) {
  const filtro = {};
  for (const campo of ['calificado', 'autor', 'viaje']) {
    if (query[campo]) {
      validarId(query[campo], campo);
      filtro[campo] = query[campo];
    }
  }

  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(query.limit) || 10));

  const [data, total] = await Promise.all([
    Calificacion.find(filtro)
      .populate(POPULATE)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),
    Calificacion.countDocuments(filtro),
  ]);

  return {
    data,
    pagination: { total, page, limit, totalPages: Math.ceil(total / limit) || 1 },
  };
}

async function obtenerPorId(id) {
  validarId(id);
  const calificacion = await Calificacion.findById(id).populate(POPULATE);
  if (!calificacion) {
    throw httpError(404, 'Calificación no encontrada');
  }
  return calificacion;
}

async function crear(autorId, datos) {
  if (String(autorId) === String(datos.calificado)) {
    throw httpError(400, 'No puedes calificarte a ti mismo');
  }

  const [viaje, calificado] = await Promise.all([
    Viaje.findById(datos.viaje),
    Usuario.findById(datos.calificado),
  ]);
  if (!viaje) {
    throw httpError(404, 'El viaje no existe');
  }
  if (!calificado) {
    throw httpError(404, 'El usuario calificado no existe');
  }

  if (viaje.estado !== 'finalizado') {
    throw httpError(409, 'Solo se puede calificar cuando el viaje está finalizado');
  }

  const participantes = await obtenerParticipantes(viaje);
  if (!participantes.has(String(autorId))) {
    throw httpError(403, 'Solo puedes calificar viajes en los que participaste');
  }
  if (!participantes.has(String(datos.calificado))) {
    throw httpError(409, 'Esa persona no participó en este viaje');
  }

  const yaExiste = await Calificacion.exists({
    viaje: datos.viaje,
    autor: autorId,
    calificado: datos.calificado,
  });
  if (yaExiste) {
    throw httpError(409, 'Ya calificaste a esta persona en este viaje');
  }

  const nueva = await Calificacion.create({ ...datos, autor: autorId });
  await recalcularPromedio(datos.calificado);
  return obtenerPorId(nueva._id);
}

// Solo el autor puede editar o borrar su calificación
async function buscarPropia(id, usuarioActualId) {
  validarId(id);
  const calificacion = await Calificacion.findById(id);
  if (!calificacion) {
    throw httpError(404, 'Calificación no encontrada');
  }
  if (String(calificacion.autor) !== String(usuarioActualId)) {
    throw httpError(403, 'Solo puedes modificar tus propias calificaciones');
  }
  return calificacion;
}

async function actualizar(id, datos, usuarioActualId) {
  const calificacion = await buscarPropia(id, usuarioActualId);
  Object.assign(calificacion, datos);
  await calificacion.save();
  await recalcularPromedio(calificacion.calificado);
  return obtenerPorId(calificacion._id);
}

async function eliminar(id, usuarioActualId) {
  const calificacion = await buscarPropia(id, usuarioActualId);
  await calificacion.deleteOne();
  await recalcularPromedio(calificacion.calificado);
  return { message: 'Calificación eliminada correctamente' };
}

module.exports = { listar, obtenerPorId, crear, actualizar, eliminar, recalcularPromedio };
