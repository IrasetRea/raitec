import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listarViajes } from '../services/viajes.service';
import { Cargando, MensajeError, SinResultados } from '../components/EstadoVista';
import { botonSecundario, campo } from '../components/ui';

// Color de la etiqueta según el estado del viaje
const colorEstado = {
  programado: 'bg-emerald-50 text-emerald-700',
  en_curso: 'bg-amber-50 text-amber-700',
  finalizado: 'bg-slate-100 text-slate-600',
  cancelado: 'bg-rose-50 text-rose-700',
};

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
      try {
        const res = await listarViajes({
          ...filtros,
          soloDisponibles: filtros.soloDisponibles ? 'true' : '',
          limit: 6,
        });
        if (activo) {
          setViajes(res.data);
          setPagination(res.pagination);
          setError('');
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

  // Cada cambio de filtro o de página vuelve a mostrar "cargando"
  function actualizarFiltros(cambio) {
    setCargando(true);
    setFiltros(cambio);
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    actualizarFiltros((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
      page: 1,
    }));
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-slate-800">Viajes disponibles</h1>
        <Link
          to="/viajes/nuevo"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 hover:no-underline"
        >
          + Publicar viaje
        </Link>
      </div>

      <div className="mt-5 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
        <input
          name="destino"
          placeholder="Buscar por destino..."
          aria-label="Buscar por destino"
          value={filtros.destino}
          onChange={handleChange}
          className={campo}
        />
        <input
          type="date"
          name="fecha"
          aria-label="Fecha del viaje"
          value={filtros.fecha}
          onChange={handleChange}
          className={campo}
        />
        <input
          type="number"
          name="precioMax"
          placeholder="Precio máximo ($)"
          aria-label="Precio máximo"
          min="0"
          value={filtros.precioMax}
          onChange={handleChange}
          className={campo}
        />
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            name="soloDisponibles"
            checked={filtros.soloDisponibles}
            onChange={handleChange}
          />
          Solo con lugares
        </label>
      </div>

      <div className="mt-6">
        {cargando && <Cargando mensaje="Cargando viajes..." />}
        {!cargando && <MensajeError error={error} />}
        {!cargando && !error && viajes.length === 0 && (
          <SinResultados
            titulo="No hay viajes"
            descripcion="No encontramos viajes que coincidan con tus filtros."
          />
        )}

        {!cargando && !error && viajes.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2">
            {viajes.map((v) => (
              <article key={v.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-lg font-semibold text-slate-800">
                    {v.origen} → {v.destino}
                  </h2>
                  <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${colorEstado[v.estado] || colorEstado.finalizado}`}>
                    {v.estado}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-600">
                  {v.fechaLegible} · Salida {v.horaSalida} · ${v.precio}
                </p>
                <p className="text-sm text-slate-600">
                  {v.lugaresDisponibles} lugares · Conductor: {v.conductorNombre}
                </p>
                <Link to={`/viajes/${v.id}`} className="mt-3 self-start text-sm font-medium">
                  Ver detalle →
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>

      {pagination.totalPages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-3 text-sm">
          <button
            type="button"
            disabled={filtros.page <= 1}
            onClick={() => actualizarFiltros((p) => ({ ...p, page: p.page - 1 }))}
            className={botonSecundario}
          >
            Anterior
          </button>
          <span className="text-slate-600">
            Página {pagination.page} de {pagination.totalPages}
          </span>
          <button
            type="button"
            disabled={filtros.page >= pagination.totalPages}
            onClick={() => actualizarFiltros((p) => ({ ...p, page: p.page + 1 }))}
            className={botonSecundario}
          >
            Siguiente
          </button>
        </div>
      )}
    </section>
  );
}
