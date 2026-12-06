const authService = require('../services/auth.service');

// POST /api/v1/auth/registro
async function registrar(req, res) {
  const resultado = await authService.registrar(req.body);
  res.status(201).json(resultado);
}

// POST /api/v1/auth/login
async function login(req, res) {
  const resultado = await authService.login(req.body);
  res.json(resultado);
}

module.exports = { registrar, login };
