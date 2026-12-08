import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listarViajes } from '../services/viajes.service';

export default function ViajesListPage() {
  const [viajes, setViajes] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [filtros, setFiltros] = useState({
    destino: '',
    fecha: '',
    precioMax: '',
    soloDisponibles: false,
    page: 1,
  });
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let activo = true;
    async function cargar() {
      setCargando(true);
      setError('');
      try {
        const res = await listarViajes({
          ...filtros,
          soloDisponibles: filtros.soloDisponibles ? 'true' : '',
          limit: 6,
        });
        if (activo) {
          setViajes(res.data);
          setPagination(res.pagination);
        }
      } catch (err) {
        if (activo) setError(err.message || 'Error al cargar viajes');
      } finally {
        if (activo) setCargando(false);
      }
    }
    cargar();
    return () => { activo = false; };
  }, [filtros]);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setFiltros((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
      page: 1,
    }));
  }

  return (
    <section style={{ padding: '1.5rem', maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Viajes disponibles</h2>
        <Link to="/viajes/nuevo">+ Publicar viaje</Link>
      </div>

      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', margin: '1rem 0' }}>
        <input
          name="destino"
          placeholder="Buscar por destino..."
          value={filtros.destino}
          onChange={handleChange}
        />
        <input type="date" name="fecha" value={filtros.fecha} onChange={handleChange} />
        <input
          type="number"
          name="precioMax"
          placeholder="Precio máximo ($)"
          min="0"
          value={filtros.precioMax}
          onChange={handleChange}
        />
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <input
            type="checkbox"
            name="soloDisponibles"
            checked={filtros.soloDisponibles}
            onChange={handleChange}
          />
          Solo con lugares
        </label>
      </div>

      {cargando && <p>Cargando viajes...</p>}
      {error && <p style={{ color: 'crimson' }}>{error}</p>}
      {!cargando && !error && viajes.length === 0 && (
        <p>No hay viajes que coincidan con tus filtros.</p>
      )}

      <div style={{ display: 'grid', gap: '1rem' }}>
        {viajes.map((v) => (
          <article
            key={v.id}
            style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '1rem' }}
          >
            <h3>{v.origen} → {v.destino}</h3>
            <p>
              Fecha: {v.fechaLegible} | Salida: {v.horaSalida} | Precio: ${v.precio}
            </p>
            <p>
              Lugares: {v.lugaresDisponibles} | Estado: <strong>{v.estado}</strong> | Conductor:{' '}
              {v.conductorNombre}
            </p>
            <Link to={`/viajes/${v.id}`}>Ver detalle</Link>
          </article>
        ))}
      </div>

      {pagination.totalPages > 1 && (
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '1rem' }}>
          <button
            type="button"
            disabled={filtros.page <= 1}
            onClick={() => setFiltros((p) => ({ ...p, page: p.page - 1 }))}
          >
            Anterior
          </button>
          <span>
            Página {pagination.page} de {pagination.totalPages}
          </span>
          <button
            type="button"
            disabled={filtros.page >= pagination.totalPages}
            onClick={() => setFiltros((p) => ({ ...p, page: p.page + 1 }))}
          >
            Siguiente
          </button>
        </div>
      )}
    </section>
  );
}