const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Usuario = require('../models/usuario.model');
const httpError = require('../utils/httpError');

function validarId(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw httpError(400, 'ID de usuario inválido');
  }
}

// Solo el dueño de la cuenta puede editarla o borrarla
function validarDueno(id, usuarioActualId) {
  if (String(id) !== String(usuarioActualId)) {
    throw httpError(403, 'Solo puedes modificar tu propia cuenta');
  }
}

// GET /usuarios?busqueda=&carrera=&page=&limit=
async function listar(query = {}) {
  const filtro = {};
  if (query.busqueda) {
    filtro.nombre = { $regex: query.busqueda.trim(), $options: 'i' };
  }
  if (query.carrera) {
    filtro.carrera = { $regex: query.carrera.trim(), $options: 'i' };
  }

  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(query.limit) || 10));

  const [data, total] = await Promise.all([
    Usuario.find(filtro).sort({ nombre: 1 }).skip((page - 1) * limit).limit(limit),
    Usuario.countDocuments(filtro),
  ]);

  return {
    data,
    pagination: { total, page, limit, totalPages: Math.ceil(total / limit) || 1 },
  };
}

async function obtenerPorId(id) {
  validarId(id);
  const usuario = await Usuario.findById(id);
  if (!usuario) {
    throw httpError(404, 'Usuario no encontrado');
  }
  return usuario;
}

async function actualizar(id, datos, usuarioActualId) {
  validarId(id);
  validarDueno(id, usuarioActualId);

  const usuario = await Usuario.findById(id);
  if (!usuario) {
    throw httpError(404, 'Usuario no encontrado');
  }

  if (datos.password) {
    datos.password = await bcrypt.hash(datos.password, 10);
  }

  Object.assign(usuario, datos);
  await usuario.save();
  return usuario;
}

// Cuenta cuántos documentos de otra colección usan a este usuario
async function contarUsos(modelo, filtro) {
  const Modelo = mongoose.models[modelo];
  return Modelo ? Modelo.countDocuments(filtro) : 0;
}

async function eliminar(id, usuarioActualId) {
  validarId(id);
  validarDueno(id, usuarioActualId);

  const usuario = await Usuario.findById(id);
  if (!usuario) {
    throw httpError(404, 'Usuario no encontrado');
  }

  // Integridad: no se borra un usuario que otras colecciones están usando
  const [vehiculos, viajes, reservas, calificaciones] = await Promise.all([
    contarUsos('Vehiculo', { propietario: id }),
    contarUsos('Viaje', { conductor: id }),
    contarUsos('Reserva', { pasajero: id }),
    contarUsos('Calificacion', { $or: [{ autor: id }, { calificado: id }] }),
  ]);

  if (vehiculos || viajes || reservas || calificaciones) {
    throw httpError(
      409,
      'No se puede eliminar la cuenta porque tiene vehículos, viajes, reservas o calificaciones registradas'
    );
  }

  await usuario.deleteOne();
  return { message: 'Usuario eliminado correctamente' };
}

module.exports = { listar, obtenerPorId, actualizar, eliminar };
