const express = require('express');
const cors = require('cors');
const { notFound, errorHandler } = require('./middlewares/errorHandler');
const authRoutes = require('./routes/auth.routes');

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json());

app.get('/api/v1/health', (req, res) => {
  res.json({ ok: true, app: 'RaiTEC API' });
});

// Rutas de cada módulo, bajo /api/v1
app.use('/api/v1/auth', authRoutes);

// Siempre al final: ruta no encontrada y manejador de errores
app.use(notFound);
app.use(errorHandler);

module.exports = app;
