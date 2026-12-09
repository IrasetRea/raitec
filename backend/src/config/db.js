const dns = require('node:dns');
dns.setServers(['8.8.8.8', '1.1.1.1']); // DNS de Google y Cloudflare

const mongoose = require('mongoose');

// Si la conexión se corta después de arrancar, solo se avisa:
// Mongoose se reconecta solo y el servidor sigue encendido
mongoose.connection.on('error', (err) => {
  console.error('Error de MongoDB:', err.message);
});
mongoose.connection.on('disconnected', () => {
  console.warn('MongoDB desconectado, intentando reconectar...');
});
mongoose.connection.on('reconnected', () => {
  console.log('MongoDB reconectado');
});

async function connectDB() {
  if (!process.env.MONGODB_URI) {
    throw new Error('Falta la variable MONGODB_URI en el archivo .env');
  }

  await mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 10000, // espera máximo 10 s para conectar
  });
  console.log('MongoDB conectado');
}

module.exports = connectDB;
