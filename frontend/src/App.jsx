import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import ViajesListPage from './pages/ViajesListPage';
import ViajeDetailPage from './pages/ViajeDetailPage';
import ViajeFormPage from './pages/ViajeFormPage';
import VehiculosPage from './pages/VehiculosPage';

export default function App() {
  return (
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
        <Route path="/mis-reservas" element={<MisReservas />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}