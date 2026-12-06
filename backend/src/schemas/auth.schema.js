const Joi = require('joi');

// Si CORREO_DOMINIO tiene valor en el .env, solo acepta correos de ese dominio
function correoInstitucional(value, helpers) {
  const dominio = (process.env.CORREO_DOMINIO || '').trim().toLowerCase();
  if (dominio && !value.toLowerCase().endsWith(`@${dominio}`)) {
    return helpers.message(`El correo debe ser institucional (@${dominio})`);
  }
  return value;
}

const registroSchema = Joi.object({
  nombre: Joi.string().trim().min(3).max(80).required().messages({
    'string.empty': 'El nombre es obligatorio',
    'string.min': 'El nombre debe tener al menos 3 caracteres',
    'any.required': 'El nombre es obligatorio',
  }),
  numeroControl: Joi.string().trim().alphanum().min(6).max(12).required().messages({
    'string.empty': 'El número de control es obligatorio',
    'string.alphanum': 'El número de control solo lleva letras y números',
    'string.min': 'El número de control debe tener al menos 6 caracteres',
    'any.required': 'El número de control es obligatorio',
  }),
  correo: Joi.string().trim().email().custom(correoInstitucional).required().messages({
    'string.empty': 'El correo es obligatorio',
    'string.email': 'El correo no es válido',
    'any.required': 'El correo es obligatorio',
  }),
  password: Joi.string().min(8).max(64).required().messages({
    'string.empty': 'La contraseña es obligatoria',
    'string.min': 'La contraseña debe tener al menos 8 caracteres',
    'any.required': 'La contraseña es obligatoria',
  }),
  telefono: Joi.string().pattern(/^\d{10}$/).required().messages({
    'string.empty': 'El teléfono es obligatorio',
    'string.pattern.base': 'El teléfono debe tener 10 dígitos',
    'any.required': 'El teléfono es obligatorio',
  }),
  carrera: Joi.string().trim().min(3).max(80).required().messages({
    'string.empty': 'La carrera es obligatoria',
    'any.required': 'La carrera es obligatoria',
  }),
});

const loginSchema = Joi.object({
  correo: Joi.string().trim().email().required().messages({
    'string.empty': 'El correo es obligatorio',
    'string.email': 'El correo no es válido',
    'any.required': 'El correo es obligatorio',
  }),
  password: Joi.string().required().messages({
    'string.empty': 'La contraseña es obligatoria',
    'any.required': 'La contraseña es obligatoria',
  }),
});

module.exports = { registroSchema, loginSchema };
