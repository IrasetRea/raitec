const mongoose = require('mongoose');

const viajeSchema = new mongoose.Schema(
  {
    origen: { type: String, required: true, trim: true },
    destino: { type: String, required: true, trim: true },
    fecha: { type: Date, required: true },
    horaSalida: {
      type: String,
      required: true,
      match: /^([01]\d|2[0-3]):([0-5]\d)$/,
    },
    precio: { type: Number, required: true, min: 0 },
    lugaresDisponibles: { type: Number, required: true, min: 0, max: 8 },
    estado: {
      type: String,
      enum: ['programado', 'en_curso', 'finalizado', 'cancelado'],
      default: 'programado',
    },
    conductor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Usuario',
      required: true,
    },
    vehiculo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Vehiculo',
      required: true,
    },
  },
  { timestamps: true, versionKey: false }
);

module.exports = mongoose.model('Viaje', viajeSchema);