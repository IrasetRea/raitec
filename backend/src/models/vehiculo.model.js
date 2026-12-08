const mongoose = require('mongoose');

const vehiculoSchema = new mongoose.Schema(
  {
    marca: { type: String, required: true, trim: true },
    modelo: { type: String, required: true, trim: true },
    color: { type: String, required: true, trim: true },
    placas: { type: String, required: true, unique: true, uppercase: true, trim: true },
    numeroAsientos: { type: Number, required: true, min: 1, max: 8 },
    propietario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Usuario',
      required: true,
    },
  },
  { timestamps: true, versionKey: false }
);

module.exports = mongoose.model('Vehiculo', vehiculoSchema);