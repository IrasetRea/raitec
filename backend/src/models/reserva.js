const mongoose = require('mongoose');

const reserva = new mongoose.Schema(//schema sirve asiganrle formato a bases de datos nosql
  {

    viaje: { type: mongoose.Schema.Types.ObjectId, ref: 'Viaje', required:[ true, 'El campo de viaje es requerido' ]},//se toma como referencia el objectid y como referencia models/viaje 
    pasajero:{type: mongoose.Schema.Types.ObjectId, ref:'Usuario', required:[true, 'El campo de pasajero es obligatorio']},
    estado:{type: String, enum: ['pendiente', 'confirmada', 'cancelada'],default: 'confirmada',}//enum sirve para restringir los valores que puede tomar el campo
    
  },
  {
    timestamps: true,// campos de fecha de creacion y actualizacion automaticamente
    versionKey: false,//versionKey desactiva el campo __v dentro de mongodb
});

module.exports = mongoose.model('Reserva', reserva);