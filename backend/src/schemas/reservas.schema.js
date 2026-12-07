const joi  = require('joi');

const objectIdPattern = /^[0-9a-fA-F]{24}$/;// Expresión regular para validar ObjectId de MongoDB

const crearReservaSchema = Joi.object({
  viaje: Joi.string().pattern(objectIdPattern).required().messages({
    'string.pattern.base': 'El ID del viaje no es válido',
    'any.required': 'El campo viaje es obligatorio',
  }),
  pasajero: Joi.string().pattern(objectIdPattern).required().messages({
    'string.pattern.base': 'El ID del pasajero no es válido',
    'any.required': 'El campo pasajero es obligatorio',
  }),
  estado: Joi.string().valid('pendiente', 'confirmada', 'cancelada').optional(),
});

const actualizarReservaSchema = Joi.object({
  estado: Joi.string().valid('pendiente', 'confirmada', 'cancelada').required().messages({
    'any.only': 'El estado debe ser pendiente, confirmada o cancelada',
    'any.required': 'El campo estado es obligatorio',
  }),
});

module.exports = { crearReservaSchema, actualizarReservaSchema };