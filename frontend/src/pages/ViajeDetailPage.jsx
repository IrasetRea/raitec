import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { cambiarEstadoViaje, eliminarViaje, obtenerViaje } from '../services/viajes.service';

export default function ViajeDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { usuario } = useAuth();
  const usuarioId = usuario?._id || usuario?.id;

  const [viaje, setViaje] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [mensajeAccion, setMensajeAccion] = useState('');

  useEffect(() => {
    let activo = true;
    async function cargar() {
      setCargando(true);
      setError('');
      try {
        const data = await obtenerViaje(id);
        if (activo) setViaje(data);
      } catch (err) {
        if (activo) setError(err.message || 'No se pudo cargar el viaje');
      } finally {
        if (activo) setCargando(false);
      }
    }
    cargar();
    return () => { activo = false; };
  }, [id]);

  async function handleEstado(nuevoEstado) {
    setMensajeAccion('');
    try {
      const actualizado = await cambiarEstadoViaje(id, nuevoEstado);
      setViaje(actualizado);
      setMensajeAccion(`Estado actualizado a ${nuevoEstado}`);
    } catch (err) {
      setMensajeAccion(err.message);
    }
  }

  async function handleEliminar() {
    if (!window.confirm('¿Seguro que deseas eliminar este viaje?')) return;
    setMensajeAccion('');
    try {
      await eliminarViaje(id);
      navigate('/viajes');
    } catch (err) {
      setMensajeAccion(err.message);
    }
  }

  if (cargando) return <p style={{ padding: '1.5rem' }}>Cargando detalle del viaje...</p>;
  if (error) return <p style={{ padding: '1.5rem', color: 'crimson' }}>{error}</p>;
  if (!viaje) return <p style={{ padding: '1.5rem' }}>Viaje no encontrado.</p>;

  const esConductor = Boolean(usuarioId && String(viaje.conductorId) === String(usuarioId));
  const viajeCerrado = ['finalizado', 'cancelado'].includes(viaje.estado);

  return (
    <section style={{ padding: '1.5rem', maxWidth: '700px', margin: '0 auto' }}>
      <Link to="/viajes">← Volver al listado</Link>
      <h2>{viaje.origen} → {viaje.destino}</h2>
      <p><strong>Fecha:</strong> {viaje.fechaLegible} a las {viaje.horaSalida}</p>
      <p><strong>Precio:</strong> ${viaje.precio}</p>
      <p><strong>Lugares disponibles:</strong> {viaje.lugaresDisponibles}</p>
      <p><strong>Estado:</strong> {viaje.estado}</p>
      <p><strong>Conductor:</strong> {viaje.conductorNombre} ({viaje.conductorTelefono})</p>
      <p><strong>Vehículo:</strong> {viaje.vehiculoEtiqueta}</p>

      {mensajeAccion && <p style={{ color: 'crimson' }}>{mensajeAccion}</p>}

      {esConductor && (
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1rem' }}>
          <Link to={`/viajes/${viaje.id}/editar`}>Editar viaje</Link>
          <button type="button" disabled={viajeCerrado || viaje.estado === 'en_curso'} onClick={() => handleEstado('en_curso')}>
            Iniciar viaje
          </button>
          <button type="button" disabled={viajeCerrado} onClick={() => handleEstado('finalizado')}>
            Finalizar viaje
          </button>
          <button type="button" disabled={viajeCerrado} onClick={() => handleEstado('cancelado')}>
            Cancelar viaje
          </button>
          <button type="button" onClick={handleEliminar}>Eliminar viaje</button>
        </div>
      )}
    </section>
  );
}