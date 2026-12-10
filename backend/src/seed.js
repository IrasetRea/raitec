require('dotenv').config();
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');

const Usuario = require('./models/usuario.model');
const Vehiculo = require('./models/vehiculo.model');
const Viaje = require('./models/viaje.model');
const Reserva = require('./models/reserva.model');
const Calificacion = require('./models/calificacion.model');

const destinosBase = [
  { origen: 'Centro San Francisco del Rincón', destino: 'ITSP (Tecnológico de Purísima)', horaSalida: '06:30', precio: 25 },
  { origen: 'Jardín Principal Purísima del Rincón', destino: 'ITSP (Tecnológico de Purísima)', horaSalida: '06:45', precio: 20 },
  { origen: 'ITSP (Tecnológico de Purísima)', destino: 'Centro San Francisco del Rincón', horaSalida: '14:15', precio: 25 },
  { origen: 'ITSP (Tecnológico de Purísima)', destino: 'Plaza Mayor León', horaSalida: '15:00', precio: 45 },
  { origen: 'Central Camionera León', destino: 'ITSP (Tecnológico de Purísima)', horaSalida: '06:15', precio: 45 },
  { origen: 'Colonia El Llano, San Francisco', destino: 'ITSP (Tecnológico de Purísima)', horaSalida: '07:30', precio: 20 },
  { origen: 'ITSP (Tecnológico de Purísima)', destino: 'Jardín Principal Purísima del Rincón', horaSalida: '16:00', precio: 20 },
  { origen: 'Bulevar Juventino Rosas, San Francisco', destino: 'ITSP (Tecnológico de Purísima)', horaSalida: '08:30', precio: 25 },
  { origen: 'ITSP (Tecnológico de Purísima)', destino: 'Colonia San Miguel, León', horaSalida: '17:10', precio: 40 },
  { origen: 'Zona Centro Purísima', destino: 'ITSP (Tecnológico de Purísima)', horaSalida: '09:40', precio: 20 },
];

async function ejecutarSeed() {
  try {
    await connectDB();
    console.log('Conectado a MongoDB...');

    await Promise.all([
      Calificacion.deleteMany({}),
      Reserva.deleteMany({}),
      Viaje.deleteMany({}),
      Vehiculo.deleteMany({}),
      Usuario.deleteMany({}),
    ]);

    const passwordHash = await bcrypt.hash('Password123!', 10);

    const usuarios = await Usuario.insertMany([
      {
        nombre: 'Cinthia Paola García',
        numeroControl: '23110341',
        correo: 'cinthia@raitec.edu.mx',
        password: passwordHash,
        carrera: 'Ingeniería Informática',
        telefono: '4761001122',
      },
      {
        nombre: 'Guadalupe Iraset Rea',
        numeroControl: '21110001',
        correo: 'guadalupe@raitec.edu.mx',
        password: passwordHash,
        carrera: 'Ingeniería Informática',
        telefono: '4761003344',
      },
      {
        nombre: 'Damian Hernández',
        numeroControl: '21110002',
        correo: 'damian@raitec.edu.mx',
        password: passwordHash,
        carrera: 'Ingeniería Informática',
        telefono: '4761005566',
      },
      {
        nombre: 'Luis Emmanuel Carreón',
        numeroControl: '21110003',
        correo: 'luis@raitec.edu.mx',
        password: passwordHash,
        carrera: 'Ingeniería en Sistemas Automotrices',
        telefono: '4761007788',
      },
    ]);

    const vehiculos = await Vehiculo.insertMany([
      {
        propietario: usuarios[0]._id,
        marca: 'Nissan',
        modelo: 'Versa',
        color: 'Blanco',
        placas: 'GTO-101-A',
        numeroAsientos: 4,
      },
      {
        propietario: usuarios[1]._id,
        marca: 'Chevrolet',
        modelo: 'Aveo',
        color: 'Gris',
        placas: 'GTO-202-B',
        numeroAsientos: 4,
      },
      {
        propietario: usuarios[2]._id,
        marca: 'Volkswagen',
        modelo: 'Vento',
        color: 'Azul',
        placas: 'GTO-303-C',
        numeroAsientos: 4,
      },
      {
        propietario: usuarios[3]._id,
        marca: 'Kia',
        modelo: 'Rio',
        color: 'Rojo',
        placas: 'GTO-404-D',
        numeroAsientos: 4,
      },
    ]);

    const hoy = new Date();
    const viajesData = Array.from({ length: 20 }, (_, i) => {
      const ruta = destinosBase[i % destinosBase.length];
      const idxConductor = i % usuarios.length;
      // Día del viaje a las 00:00 UTC (igual que las fechas que llegan del formulario)
      const fechaViaje = new Date(Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + Math.floor(i / 4) + 1));

      return {
        conductor: usuarios[idxConductor]._id,
        vehiculo: vehiculos[idxConductor]._id,
        origen: ruta.origen,
        destino: ruta.destino,
        fecha: fechaViaje,
        horaSalida: ruta.horaSalida,
        precio: ruta.precio,
        lugaresDisponibles: (i % 3) + 2, 
        estado: 'programado',
      };
    });

    const viajesCreados = await Viaje.insertMany(viajesData);

    await Reserva.insertMany([
      { viaje: viajesCreados[0]._id, pasajero: usuarios[1]._id, estado: 'activa' },
      { viaje: viajesCreados[1]._id, pasajero: usuarios[2]._id, estado: 'activa' },
    ]);

    await Promise.all([
      Viaje.findByIdAndUpdate(viajesCreados[0]._id, { $inc: { lugaresDisponibles: -1 } }),
      Viaje.findByIdAndUpdate(viajesCreados[1]._id, { $inc: { lugaresDisponibles: -1 } }),
    ]);

    console.log('Seed completado: 4 usuarios, 4 vehículos, 20 viajes y 2 reservas creados.');
    process.exit(0);
  } catch (error) {
    console.error('Error ejecutando seed:', error.message);
    process.exit(1);
  }
}

ejecutarSeed();