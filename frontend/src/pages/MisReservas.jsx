import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  obtenerMisReservas,
  cancelarReserva,
  eliminarReserva,
} from '../services/reservas.service';
import { Cargando, MensajeError, SinResultados } from '../components/EstadoVista';
import BotonWhatsApp from '../components/BotonWhatsApp';

export default function MisReservas() {
  const { usuario } = useAuth();
  const userId = usuario?._id || usuario?.id;

  const [reservas, setReservas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [procesandoId, setProcesandoId] = useState(null);

  // "recarga" cambia cuando cancelamos una reserva, así se vuelve a pedir la lista
  const [recarga, setRecarga] = useState(0);

  useEffect(() => {
    if (!userId) return;
    let activo = true;
    async function cargarReservas() {
      try {
        const lista = await obtenerMisReservas(userId);
        if (activo) {
          setReservas(lista);
          setError('');
        }
      } catch (err) {
        if (activo) setError(err.message || 'No se pudieron cargar tus reservas.');
      } finally {
        if (activo) setCargando(false);
      }
    }
    cargarReservas();
    return () => { activo = false; };
  }, [userId, recarga]);

  const handleCancelar = async (reservaId) => {
    if (!window.confirm('¿Seguro que deseas cancelar esta reserva? El lugar volverá a quedar disponible.')) {
      return;
    }
    try {
      setProcesandoId(reservaId);
      setError('');
      await cancelarReserva(reservaId);
      setRecarga((n) => n + 1);
    } catch (err) {
      setError(err.message || 'Error al cancelar la reserva.');
    } finally {
      setProcesandoId(null);
    }
  };

  const handleEliminar = async (reservaId) => {
    if (!window.confirm('¿Eliminar esta reserva de tu historial?')) return;
    try {
      setProcesandoId(reservaId);
      setError('');
      await eliminarReserva(reservaId);
      setReservas((prev) => prev.filter((r) => r._id !== reservaId));
    } catch (err) {
      setError(err.message || 'Error al eliminar la reserva.');
    } finally {
      setProcesandoId(null);
    }
  };

  const estilosEstado = {
    activa: 'bg-emerald-100 text-emerald-800',
    cancelada: 'bg-rose-100 text-rose-800',
    completada: 'bg-indigo-100 text-indigo-800',
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Mis reservas</h1>
          <p className="text-sm text-slate-500">Consulta tus lugares apartados y contacta a tu conductor.</p>
        </div>
        <Link
          to="/viajes"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          Buscar viajes
        </Link>
      </div>

      <MensajeError error={error} onReintentar={() => setRecarga((n) => n + 1)} />

      {cargando ? (
        <Cargando mensaje="Cargando tus reservas..." />
      ) : reservas.length === 0 ? (
        <SinResultados
          titulo="Aún no tienes reservas"
          descripcion="Explora los viajes disponibles y aparta tu lugar."
        />
      ) : (
        <div className="space-y-4">
          {reservas.map((reserva) => {
            const viaje = reserva.viaje || {};
            const conductor = viaje.conductor || {};
            const vehiculo = viaje.vehiculo || {};

            return (
              <div
                key={reserva._id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${estilosEstado[reserva.estado] || 'bg-slate-100 text-slate-700'}`}>
                      {reserva.estado}
                    </span>
                    <span className="text-xs text-slate-500">
                      {viaje.fecha ? new Date(viaje.fecha).toLocaleDateString('es-MX', { timeZone: 'UTC' }) : ''} · {viaje.horaSalida}
                    </span>
                  </div>

                  <h2 className="text-lg font-semibold text-slate-800">
                    {viaje.origen} → {viaje.destino}
                  </h2>

                  <p className="text-sm text-slate-600">
                    Conductor: <span className="font-medium">{conductor.nombre || 'No disponible'}</span> · Precio:{' '}
                    <span className="font-semibold text-slate-800">${viaje.precio} MXN</span>
                  </p>

                  {vehiculo.marca && (
                    <p className="text-xs text-slate-500">
                      Vehículo: {vehiculo.marca} {vehiculo.modelo} ({vehiculo.color}) · Placas: {vehiculo.placas}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {reserva.estado === 'activa' && (
                    <>
                      <BotonWhatsApp
                        telefono={conductor.telefono}
                        nombre={conductor.nombre}
                        origen={viaje.origen}
                        destino={viaje.destino}
                        fecha={viaje.fecha}
                      />
                      <button
                        disabled={procesandoId === reserva._id}
                        onClick={() => handleCancelar(reserva._id)}
                        className="rounded-lg border border-rose-300 px-3 py-2 text-sm font-medium text-rose-700 hover:bg-rose-50 disabled:opacity-50"
                      >
                        {procesandoId === reserva._id ? 'Cancelando...' : 'Cancelar lugar'}
                      </button>
                    </>
                  )}

                  {reserva.estado === 'completada' && viaje._id && (
                    <Link to={`/viajes/${viaje._id}/calificar`} className="rounded-lg bg-amber-500 px-3 py-2 text-sm font-medium text-white hover:bg-amber-600 hover:no-underline">
                      Calificar viaje
                    </Link>
                  )}
                  {reserva.estado !== 'activa' && (
                    <button
                      disabled={procesandoId === reserva._id}
                      onClick={() => handleEliminar(reserva._id)}
                      className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 disabled:opacity-50"
                    >
                      Eliminar
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}