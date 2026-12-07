const mongoose = require('mongoose');

const reserva = new mongoose.Schema(//schema sirve asiganrle formato a bases de datos nosql
  {

    viaje: { type: mongoose.Schema.Types.ObjectId, ref: 'Viaje', required:[ true, 'El campo de viaje es requerido' ]},//se toma como referencia el objectid y como referencia models/viaje 
    pasajero:{type: mongoose.Schema.Types.ObjectId, ref:'Usuario', required:[true, 'El campo de pasajero es obligatorio']},
    estado:{type: String, enum: ['pendiente', 'confirmada', 'cancelada'],default: 'confirmada',}//enum sirve para restringir los valores que puede tomar el campo
    
  },
  {
    timestamps: true,//timestamps sirve para crear campos de fecha de creacion y actualizacion automaticamente
    versionKey: false,//versionKey sirve para desactivar el campo __v que se crea automaticamente en mongoose
});

module.exports = mongoose.model('Reserva', reserva);