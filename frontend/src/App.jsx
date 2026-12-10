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
import CalificarViajePage from './pages/CalificarViajePage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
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
          <Route path="/mis-reservas" element={<RutaPrivada><MisReservas /></RutaPrivada>} />
          <Route path="/viajes/:id/calificar" element={<RutaPrivada><CalificarViajePage /></RutaPrivada>} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        </main>

        <footer className="mt-10 border-t-4 border-indigo-500 bg-indigo-600 px-4 py-5 text-center text-sm text-white">
          RaiTEC · Proyecto Tercer Parcial - Desarrollo de Aplicaciones Web · Tec Purísima
        </footer>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
