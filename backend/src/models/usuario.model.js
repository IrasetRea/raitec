const mongoose = require('mongoose');

const usuarioSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true, trim: true },
    numeroControl: { type: String, required: true, unique: true, trim: true },
    correo: { type: String, required: true, unique: true, lowercase: true, trim: true },
    // select: false = la contraseña nunca sale en las consultas normales
    password: { type: String, required: true, select: false },
    telefono: { type: String, required: true, match: /^\d{10}$/ },
    carrera: { type: String, required: true, trim: true },
    calificacionPromedio: { type: Number, default: 0, min: 0, max: 5 },
    totalCalificaciones: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true, versionKey: false }
);

// Al convertir a JSON se quita la contraseña por si acaso
usuarioSchema.set('toJSON', {
  transform: (doc, ret) => {
    delete ret.password;
    return ret;
  },
});

module.exports = mongoose.model('Usuario', usuarioSchema);
