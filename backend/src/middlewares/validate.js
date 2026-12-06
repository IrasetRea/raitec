const httpError = require('../utils/httpError');

// Valida req.body con un esquema de Joi; si falla responde 400
function validate(schema) {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body || {}, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const detalle = error.details.map((d) => d.message).join(', ');
      return next(httpError(400, detalle));
    }

    req.body = value;
    next();
  };
}

module.exports = validate;
