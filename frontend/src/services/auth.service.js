import { apiRequest } from './api';

export function iniciarSesion(correo, password) {
  return apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ correo, password }),
  });
}

export function registrarUsuario(datos) {
  return apiRequest('/auth/registro', {
    method: 'POST',
    body: JSON.stringify(datos),
  });
}

// Devuelve el usuario dueño del token guardado
export function obtenerPerfil() {
  return apiRequest('/auth/me');
}
