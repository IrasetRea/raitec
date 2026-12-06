const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/usuario.model');
const httpError = require('../utils/httpError');

function generarToken(usuario) {
  return jwt.sign({ id: usuario._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
}

async function registrar(datos) {
  const correo = datos.correo.toLowerCase();

  // Revisamos duplicados antes de guardar para dar un mensaje claro (409)
  if (await Usuario.exists({ correo })) {
    throw httpError(409, 'Ya existe una cuenta con ese correo');
  }
  if (await Usuario.exists({ numeroControl: datos.numeroControl })) {
    throw httpError(409, 'Ya existe una cuenta con ese número de control');
  }

  // La contraseña se guarda cifrada, nunca en texto plano
  const passwordCifrada = await bcrypt.hash(datos.password, 10);

  const usuario = await Usuario.create({ ...datos, correo, password: passwordCifrada });

  return { token: generarToken(usuario), usuario };
}

async function login({ correo, password }) {
  const usuario = await Usuario.findOne({ correo: correo.toLowerCase() }).select('+password');

  // Mismo mensaje si no existe el correo o si la contraseña está mal
  const passwordCorrecta = usuario && (await bcrypt.compare(password, usuario.password));
  if (!passwordCorrecta) {
    throw httpError(401, 'Correo o contraseña incorrectos');
  }

  return { token: generarToken(usuario), usuario };
}

module.exports = { registrar, login };
