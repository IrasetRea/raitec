import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import RutaPrivada from './components/RutaPrivada';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import ViajesListPage from './pages/ViajesListPage';
import ViajeDetailPage from './pages/ViajeDetailPage';
import ViajeFormPage from './pages/ViajeFormPage';
import VehiculosPage from './pages/VehiculosPage';
import LoginPage from './pages/LoginPage';
import RegistroPage from './pages/RegistroPage';
import PerfilPage from './pages/PerfilPage';
import MisReservas from './pages/MisReservas';

export default function App() {
  return (
<<<<<<< HEAD
    <BrowserRouter>
      <nav style={{ display: 'flex', gap: '1rem', padding: '1rem', borderBottom: '1px solid #ddd' }}>
        <Link to="/">Inicio</Link>
        <Link to="/viajes">Viajes</Link>
        <Link to="/viajes/nuevo">Publicar viaje</Link>
        <Link to="/vehiculos">Mis vehículos</Link>
      </nav>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/viajes" element={<ViajesListPage />} />
        <Route path="/viajes/nuevo" element={<ViajeFormPage />} />
        <Route path="/viajes/:id" element={<ViajeDetailPage />} />
        <Route path="/viajes/:id/editar" element={<ViajeFormPage />} />
        <Route path="/vehiculos" element={<VehiculosPage />} />
        <Route path="/mis-reservas" element={<RutaPrivada><MisReservas /></RutaPrivada>} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
=======
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          {/* Públicas */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/registro" element={<RegistroPage />} />
          <Route path="/viajes" element={<ViajesListPage />} />
          <Route path="/viajes/:id" element={<ViajeDetailPage />} />

          {/* Privadas: necesitan sesión */}
          <Route path="/viajes/nuevo" element={<RutaPrivada><ViajeFormPage /></RutaPrivada>} />
          <Route path="/viajes/:id/editar" element={<RutaPrivada><ViajeFormPage /></RutaPrivada>} />
          <Route path="/vehiculos" element={<RutaPrivada><VehiculosPage /></RutaPrivada>} />
          <Route path="/perfil" element={<RutaPrivada><PerfilPage /></RutaPrivada>} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
>>>>>>> main
  );
}
