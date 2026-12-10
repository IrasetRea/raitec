import { apiRequest } from './api';

export async function obtenerMisReservas(pasajeroId) {
  const res = await apiRequest(`/reservas?pasajero=${pasajeroId}&limit=50`);
  return res.data || [];
}

export async function crearReserva(viajeId) {
  return apiRequest('/reservas', {
    method: 'POST',
    body: JSON.stringify({ viaje: viajeId }),
  });
}

export async function cancelarReserva(reservaId) {
  return apiRequest(`/reservas/${reservaId}`, {
    method: 'PATCH',
    body: JSON.stringify({ estado: 'cancelada' }),
  });
}

export async function eliminarReserva(reservaId) {
  return apiRequest(`/reservas/${reservaId}`, {
    method: 'DELETE',
  });
}