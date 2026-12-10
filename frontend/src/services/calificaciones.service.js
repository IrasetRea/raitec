import { apiRequest } from './api';

export function crearCalificacion(datos) {
  return apiRequest('/calificaciones', {
    method: 'POST',
    body: JSON.stringify(datos),
  });
}

// Calificaciones de un viaje hechas por un autor (para saber a quién ya calificó)
export async function listarCalificacionesDeViaje(viajeId, autorId) {
  const res = await apiRequest(`/calificaciones?viaje=${viajeId}&autor=${autorId}&limit=50`);
  return Array.isArray(res.data) ? res.data : [];
}

// Reservas del viaje que no se cancelaron: ellos son los pasajeros que viajaron
export async function listarPasajerosDeViaje(viajeId) {
  const res = await apiRequest(`/reservas?viaje=${viajeId}&limit=50`);
  const reservas = Array.isArray(res.data) ? res.data : [];
  return reservas.filter((r) => r.estado !== 'cancelada').map((r) => r.pasajero);
}
