const Joi = require('joi');

const objectId = Joi.string().hex().length(24);

const puntuacion = Joi.number().integer().min(1).max(5).messages({
  'number.base': 'La puntuación debe ser un número',
  'number.min': 'La puntuación va de 1 a 5',
  'number.max': 'La puntuación va de 1 a 5',
  'number.integer': 'La puntuación debe ser un número entero',
  'any.required': 'La puntuación es obligatoria',
});

const comentario = Joi.string().trim().max(300).allow('').messages({
  'string.max': 'El comentario puede tener máximo 300 caracteres',
});

// El autor no se manda: es el usuario con sesión iniciada
const crearCalificacionSchema = Joi.object({
  viaje: objectId.required().messages({
    'string.hex': 'El ID del viaje no es válido',
    'string.length': 'El ID del viaje no es válido',
    'any.required': 'El viaje es obligatorio',
  }),
  calificado: objectId.required().messages({
    'string.hex': 'El ID del usuario calificado no es válido',
    'string.length': 'El ID del usuario calificado no es válido',
    'any.required': 'El usuario calificado es obligatorio',
  }),
  puntuacion: puntuacion.required(),
  comentario,
});

const actualizarCalificacionSchema = Joi.object({ puntuacion, comentario })
  .min(1)
  .messages({ 'object.min': 'Envía la puntuación o el comentario' });

module.exports = { crearCalificacionSchema, actualizarCalificacionSchema };
