import { apiRequest } from './api';
import { adaptarVehiculo } from '../adapters/vehiculo.adapter';

export async function listarVehiculos(propietario) {
  const query = propietario ? `?propietario=${encodeURIComponent(propietario)}` : '';
  const data = await apiRequest(`/vehiculos${query}`);
  return Array.isArray(data) ? data.map(adaptarVehiculo) : [];
}

export async function obtenerVehiculo(id) {
  const data = await apiRequest(`/vehiculos/${id}`);
  return adaptarVehiculo(data);
}

export async function crearVehiculo(payload) {
  const data = await apiRequest('/vehiculos', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  return adaptarVehiculo(data);
}

export async function actualizarVehiculo(id, payload) {
  const data = await apiRequest(`/vehiculos/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
  return adaptarVehiculo(data);
}

export async function eliminarVehiculo(id) {
  return apiRequest(`/vehiculos/${id}`, { method: 'DELETE' });
}