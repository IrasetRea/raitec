const Joi = require('joi');

const objectId = Joi.string().hex().length(24);

const crearVehiculoSchema = Joi.object({
  marca: Joi.string().trim().min(2).max(50).required(),
  modelo: Joi.string().trim().min(1).max(50).required(),
  color: Joi.string().trim().min(2).max(30).required(),
  placas: Joi.string().trim().uppercase().min(5).max(12).required(),
  numeroAsientos: Joi.number().integer().min(1).max(8).required(),
  propietario: objectId.optional(),
});

const actualizarVehiculoSchema = Joi.object({
  marca: Joi.string().trim().min(2).max(50),
  modelo: Joi.string().trim().min(1).max(50),
  color: Joi.string().trim().min(2).max(30),
  placas: Joi.string().trim().uppercase().min(5).max(12),
  numeroAsientos: Joi.number().integer().min(1).max(8),
}).min(1);

module.exports = { crearVehiculoSchema, actualizarVehiculoSchema };