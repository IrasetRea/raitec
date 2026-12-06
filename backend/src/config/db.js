const dns = require('node:dns');
dns.setServers(['8.8.8.8', '1.1.1.1']); // DNS de Google y Cloudflare

const mongoose = require('mongoose');

async function connectDB() {
  if (!process.env.MONGODB_URI) {
    throw new Error('Falta la variable MONGODB_URI en el archivo .env');
  }

  await mongoose.connect(process.env.MONGODB_URI);
  console.log('MongoDB conectado');
}

module.exports = connectDB;