const Joi = require('joi');

const objectId = Joi.string().hex().length(24);

const crearViajeSchema = Joi.object({
  origen: Joi.string().trim().min(2).max(100).required(),
  destino: Joi.string().trim().min(2).max(100).required(),
  fecha: Joi.date().iso().required(),
  horaSalida: Joi.string()
    .pattern(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .required()
    .messages({ 'string.pattern.base': 'horaSalida debe tener formato HH:MM (ej. 10:45)' }),
  precio: Joi.number().min(0).required(),
  lugaresDisponibles: Joi.number().integer().min(1).max(8).required(),
  conductor: objectId.optional(),
  vehiculo: objectId.required(),
});

const actualizarViajeSchema = Joi.object({
  origen: Joi.string().trim().min(2).max(100),
  destino: Joi.string().trim().min(2).max(100),
  fecha: Joi.date().iso(),
  horaSalida: Joi.string()
    .pattern(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .messages({ 'string.pattern.base': 'horaSalida debe tener formato HH:MM (ej. 10:45)' }),
  precio: Joi.number().min(0),
  lugaresDisponibles: Joi.number().integer().min(0).max(8),
  // El estado NO se edita aquí: solo con PATCH /viajes/:id/estado (respeta el orden del viaje)
  vehiculo: objectId,
}).min(1);

const cambiarEstadoViajeSchema = Joi.object({
  estado: Joi.string().valid('programado', 'en_curso', 'finalizado', 'cancelado').required(),
});

module.exports = {
  crearViajeSchema,
  actualizarViajeSchema,
  cambiarEstadoViajeSchema,
};