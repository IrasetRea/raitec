const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json());

app.get('/api/v1/health', (req, res) => {
  res.json({ ok: true, app: 'RaiTEC API' });
});

// Aquí se registrarán las rutas de cada módulo, bajo /api/v1

module.exports = app;