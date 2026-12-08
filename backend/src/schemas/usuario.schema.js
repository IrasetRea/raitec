const Joi = require('joi');

// Al editar el perfil no se cambia el correo ni el número de control
const actualizarUsuarioSchema = Joi.object({
  nombre: Joi.string().trim().min(3).max(80).messages({
    'string.min': 'El nombre debe tener al menos 3 caracteres',
  }),
  telefono: Joi.string().pattern(/^\d{10}$/).messages({
    'string.pattern.base': 'El teléfono debe tener 10 dígitos',
  }),
  carrera: Joi.string().trim().min(3).max(80),
  password: Joi.string().min(8).max(64).messages({
    'string.min': 'La contraseña debe tener al menos 8 caracteres',
  }),
})
  .min(1)
  .messages({ 'object.min': 'Envía al menos un campo para actualizar' });

module.exports = { actualizarUsuarioSchema };
