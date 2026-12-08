import { apiRequest } from './api';
import { adaptarViaje } from '../adapters/viaje.adapter';

export async function listarViajes(filtros = {}) {
  const params = new URLSearchParams();
  Object.entries(filtros).forEach(([key, val]) => {
    if (val !== undefined && val !== null && val !== '') {
      params.append(key, val);
    }
  });
  const query = params.toString() ? `?${params.toString()}` : '';
  const res = await apiRequest(`/viajes${query}`);
  return {
    data: Array.isArray(res.data) ? res.data.map(adaptarViaje) : [],
    pagination: res.pagination || { total: 0, page: 1, limit: 10, totalPages: 1 },
  };
}

export async function obtenerViaje(id) {
  const data = await apiRequest(`/viajes/${id}`);
  return adaptarViaje(data);
}

export async function crearViaje(payload) {
  const data = await apiRequest('/viajes', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  return adaptarViaje(data);
}

export async function actualizarViaje(id, payload) {
  const data = await apiRequest(`/viajes/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
  return adaptarViaje(data);
}

export async function cambiarEstadoViaje(id, estado) {
  const data = await apiRequest(`/viajes/${id}/estado`, {
    method: 'PATCH',
    body: JSON.stringify({ estado }),
  });
  return adaptarViaje(data);
}

export async function eliminarViaje(id) {
  return apiRequest(`/viajes/${id}`, { method: 'DELETE' });
}