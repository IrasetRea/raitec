const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1';

export async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem('token');

  // Primero las opciones y al final los headers juntos,
  // para que un header extra no borre el token ni el Content-Type
  const config = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  };

  const response = await fetch(`${API_URL}${endpoint}`, config);
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.message || data.error || 'Error en la petición');
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}
