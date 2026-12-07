const reservaService = require('../services/reservaService');

async function listarReservas(req, res, next) {
  try {
    const filtros = {};
    if (req.query.pasajero) filtros.pasajero = req.query.pasajero;
    if (req.query.viaje) filtros.viaje = req.query.viaje;

    const reservas = await reservaService.obtenerTodas(filtros);
    res.status(200).json({
      ok: true,
      status: 200,
      data: reservas,
    });
  } catch (error) {
    next(error);
  }
}

async function obtenerReserva(req, res, next) {
  try {
    const reserva = await reservaService.obtenerPorId(req.params.id);
    res.status(200).json({
      ok: true,
      status: 200,
      data: reserva,
    });
  } catch (error) {
    next(error);
  }
}

async function crearReserva(req, res, next) {
  try {
    const nuevaReserva = await reservaService.crear(req.body);
    res.status(201).json({
      ok: true,
      status: 201,
      mensaje: 'Reserva creada correctamente',
      data: nuevaReserva,
    });
  } catch (error) {
    next(error);
  }
}

async function actualizarReserva(req, res, next) {
  try {
    const reservaActualizada = await reservaService.actualizar(req.params.id, req.body);
    res.status(200).json({
      ok: true,
      status: 200,
      mensaje: 'Reserva actualizada correctamente',
      data: reservaActualizada,
    });
  } catch (error) {
    next(error);
  }
}

async function eliminarReserva(req, res, next) {
  try {
    await reservaService.eliminar(req.params.id);
    res.status(200).json({
      ok: true,
      status: 200,
      mensaje: 'Reserva eliminada correctamente',
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  listarReservas,
  obtenerReserva,
  crearReserva,
  actualizarReserva,
  eliminarReserva,
};