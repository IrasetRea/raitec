const mongoose = require('mongoose');

const calificacionSchema = new mongoose.Schema(
  {
    viaje: { type: mongoose.Schema.Types.ObjectId, ref: 'Viaje', required: true },
    autor: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
    calificado: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
    puntuacion: { type: Number, required: true, min: 1, max: 5 },
    comentario: { type: String, trim: true, maxlength: 300, default: '' },
  },
  { timestamps: true, versionKey: false }
);

// Una persona califica una sola vez a otra en el mismo viaje
calificacionSchema.index({ viaje: 1, autor: 1, calificado: 1 }, { unique: true });

module.exports = mongoose.model('Calificacion', calificacionSchema, 'calificaciones');
