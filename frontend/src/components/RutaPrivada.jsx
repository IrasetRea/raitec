import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Cargando } from './EstadoVista';

// Envuelve una página que necesita sesión.
// Si no hay sesión, manda al login y recuerda a dónde quería ir.
export default function RutaPrivada({ children }) {
  const { usuario, cargando } = useAuth();
  const location = useLocation();

  if (cargando) {
    return <Cargando mensaje="Revisando tu sesión..." />;
  }

  if (!usuario) {
    return <Navigate to="/login" replace state={{ desde: location.pathname }} />;
  }

  return children;
}
