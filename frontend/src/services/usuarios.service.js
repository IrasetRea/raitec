import { apiRequest } from './api';

export function obtenerUsuario(id) {
  return apiRequest(`/usuarios/${id}`);
}

export function actualizarUsuario(id, datos) {
  return apiRequest(`/usuarios/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(datos),
  });
}

// Calificaciones que recibió un usuario, las más recientes primero
export async function listarCalificacionesRecibidas(usuarioId, page = 1) {
  const res = await apiRequest(`/calificaciones?calificado=${usuarioId}&page=${page}&limit=5`);
  return {
    data: Array.isArray(res.data) ? res.data : [],
    pagination: res.pagination || { total: 0, page: 1, totalPages: 1 },
  };
}
