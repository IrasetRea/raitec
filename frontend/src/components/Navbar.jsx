import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Estilo de cada enlace: resaltado cuando es la página actual
const enlace = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-bold transition hover:no-underline ${
    isActive ? 'bg-white text-indigo-600 shadow-sm' : 'text-indigo-600 hover:bg-white/60'
  }`;

export default function Navbar() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();
  const [abierto, setAbierto] = useState(false); // menú en celular

  function cerrarSesion() {
    logout();
    setAbierto(false);
    navigate('/login');
  }

  const cerrarMenu = () => setAbierto(false);

  const enlaces = (
    <>
      <NavLink to="/viajes" end className={enlace} onClick={cerrarMenu}>Viajes</NavLink>
      {usuario && (
        <>
          <NavLink to="/viajes/nuevo" className={enlace} onClick={cerrarMenu}>Publicar viaje</NavLink>
          <NavLink to="/vehiculos" className={enlace} onClick={cerrarMenu}>Mis vehículos</NavLink>
          <NavLink to="/mis-reservas" className={enlace} onClick={cerrarMenu}>Mis reservas</NavLink>
        </>
      )}
    </>
  );

  const cuenta = usuario ? (
    <>
      <NavLink to="/perfil" className={enlace} onClick={cerrarMenu}>
        Hola, {usuario.nombre.split(' ')[0]}
      </NavLink>
      <button
        type="button"
        onClick={cerrarSesion}
        className="rounded-full border border-indigo-700 bg-indigo-600 px-4 py-2 text-sm font-bold text-white hover:bg-indigo-700"
      >
        Cerrar sesión
      </button>
    </>
  ) : (
    <>
      <NavLink to="/login" className={enlace} onClick={cerrarMenu}>Iniciar sesión</NavLink>
      <Link
        to="/registro"
        onClick={cerrarMenu}
        className="rounded-full border border-indigo-700 bg-indigo-600 px-4 py-2 text-sm font-bold text-white hover:bg-indigo-700 hover:no-underline"
      >
        Registrarse
      </Link>
    </>
  );

  return (
    <header className="sticky top-0 z-10 border-b border-white bg-gradient-to-r from-indigo-100 via-indigo-50 to-indigo-100 shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-4 md:px-8">
        <Link to="/" className="mr-4 text-3xl font-bold tracking-wide text-indigo-600 hover:no-underline">
          RaiTEC
        </Link>

        {/* Computadora: todo en una fila */}
        <div className="hidden flex-1 items-center justify-center gap-1 md:flex">{enlaces}</div>
        <div className="hidden items-center gap-2 md:flex">{cuenta}</div>

        {/* Celular: botón para abrir el menú */}
        <button
          type="button"
          onClick={() => setAbierto(!abierto)}
          aria-expanded={abierto}
          aria-label="Abrir menú"
          className="ml-auto rounded-lg border border-indigo-700 bg-indigo-600 px-3 py-2 text-sm font-bold text-white md:hidden"
        >
          {abierto ? 'Cerrar' : 'Menú'}
        </button>
      </nav>

      {abierto && (
        <div className="flex flex-col gap-1 border-t border-white px-4 py-3 md:hidden">
          {enlaces}
          <div className="mt-2 flex flex-col gap-2 border-t border-white pt-2">{cuenta}</div>
        </div>
      )}
    </header>
  );
}
