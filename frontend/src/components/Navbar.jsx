import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  function cerrarSesion() {
    logout();
    navigate('/login');
  }

  return (
    <nav
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '1rem',
        padding: '1rem',
        borderBottom: '1px solid #ddd',
      }}
    >
      <Link to="/" style={{ fontWeight: 700 }}>RaiTEC</Link>
      <Link to="/viajes">Viajes</Link>

      {usuario && (
        <>
          <Link to="/viajes/nuevo">Publicar viaje</Link>
          <Link to="/vehiculos">Mis vehículos</Link>
          <Link to="/mis-reservas">Mis reservas</Link>
        </>
      )}

      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {usuario ? (
          <>
            <Link to="/perfil">Hola, {usuario.nombre.split(' ')[0]}</Link>
            <button type="button" onClick={cerrarSesion}>Cerrar sesión</button>
          </>
        ) : (
          <>
            <Link to="/login">Iniciar sesión</Link>
            <Link to="/registro">Registrarse</Link>
          </>
        )}
      </div>
    </nav>
  );
}
