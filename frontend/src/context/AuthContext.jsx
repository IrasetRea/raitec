import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { iniciarSesion, obtenerPerfil, registrarUsuario } from '../services/auth.service';

const AuthContext = createContext(null);

// Guarda quién inició sesión y lo comparte con toda la app
export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  // true mientras revisamos si el token guardado sigue siendo válido
  // (si no hay token, no hay nada que revisar)
  const [cargando, setCargando] = useState(() => Boolean(localStorage.getItem('token')));

  // Al abrir o recargar la página: si hay token, preguntamos a la API quién es
  useEffect(() => {
    if (!localStorage.getItem('token')) return;

    obtenerPerfil()
      .then((datos) => setUsuario(datos))
      .catch(() => localStorage.removeItem('token')) // token vencido o falso
      .finally(() => setCargando(false));
  }, []);

  async function login(correo, password) {
    const { token, usuario: datos } = await iniciarSesion(correo, password);
    localStorage.setItem('token', token);
    setUsuario(datos);
  }

  async function registro(formulario) {
    const { token, usuario: datos } = await registrarUsuario(formulario);
    localStorage.setItem('token', token);
    setUsuario(datos);
  }

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    setUsuario(null);
  }, []);

  return (
    <AuthContext.Provider value={{ usuario, setUsuario, cargando, login, registro, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Para usarlo en cualquier componente: const { usuario, logout } = useAuth();
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}
