const Joi  = require('joi');

const objectIdPattern = Joi.string().hex().length(24);// Expresión regular para validar ObjectId de MongoDB

const crearReservaSchema = Joi.object({
  viaje: objectId.required().messages({
    'string.hex': 'El ID del viaje no es válido',
    'string.length': 'El ID del viaje no es válido',
    'any.required': 'El viaje es obligatorio',
  }),
});

const actualizarReservaSchema = Joi.object({
  estado: Joi.string().valid('cancelada').required().messages({
    'any.only': 'Solo se puede cambiar el estado a cancelada',
    'any.required': 'El estado es obligatorio',
  }),
});

module.exports = { crearReservaSchema, actualizarReservaSchema };