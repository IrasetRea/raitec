const express = require('express');
const cors = require('cors');
const { notFound, errorHandler } = require('./middlewares/errorHandler');
const authRoutes = require('./routes/auth.routes');
const vehiculoRoutes = require('./routes/vehiculo.routes');
const viajeRoutes = require('./routes/viaje.routes');
const usuarioRoutes = require('./routes/usuario.routes');
const calificacionRoutes = require('./routes/calificacion.routes');
const reservaRoutes = require('./routes/reserva.routes');

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json());

app.get('/api/v1/health', (req, res) => {
  res.json({ ok: true, app: 'RaiTEC API' });
});

// Rutas de cada módulo, bajo /api/v1
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/vehiculos', vehiculoRoutes);
app.use('/api/v1/viajes', viajeRoutes);
app.use('/api/v1/usuarios', usuarioRoutes);
app.use('/api/v1/calificaciones', calificacionRoutes);
app.use('/api/v1/reservas', reservaRoutes);

// Siempre al final: ruta no encontrada y manejador de errores
app.use(notFound);
app.use(errorHandler);

module.exports = app;