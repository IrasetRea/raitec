import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listarViajes } from '../services/viajes.service';
import { useAuth } from '../context/AuthContext';
import { Cargando, MensajeError, SinResultados } from '../components/EstadoVista';
import BarraLateral from '../components/BarraLateral';
import { botonSecundario, cuadrito, panelAzul } from '../components/ui';

// Color de la etiqueta según el estado del viaje
const colorEstado = {
  programado: 'bg-emerald-100 text-emerald-800',
  en_curso: 'bg-amber-100 text-amber-800',
  finalizado: 'bg-slate-200 text-slate-700',
  cancelado: 'bg-rose-100 text-rose-800',
};

const filtrosIniciales = {
  destino: '',
  fecha: '',
  precioMax: '',
  soloDisponibles: false,
  soloMios: false,
  page: 1,
};

const campoFiltro = 'w-full rounded-md border-0 bg-white px-3 py-2 font-texto text-sm text-slate-800 outline-none focus:ring-2 focus:ring-indigo-200';

function Estado({ estado }) {
  return (
    <span className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-bold ${colorEstado[estado] || colorEstado.finalizado}`}>
      {estado === 'en_curso' ? 'en curso' : estado}
    </span>
  );
}

function BotonDetalle({ id }) {
  return (
    <Link
      to={`/viajes/${id}`}
      className="inline-block whitespace-nowrap rounded-md border border-indigo-700 bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 hover:no-underline"
    >
      Ver detalle
    </Link>
  );
}

export default function ViajesListPage() {
  const { usuario } = useAuth();
  const usuarioId = usuario?._id || usuario?.id;
  const [viajes, setViajes] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [filtros, setFiltros] = useState(filtrosIniciales);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let activo = true;
    async function cargar() {
      try {
        const { soloMios, ...resto } = filtros;
        const res = await listarViajes({
          ...resto,
          soloDisponibles: filtros.soloDisponibles ? 'true' : '',
          // "Solo mis viajes": el conductor ve los viajes que publicó para iniciarlos o finalizarlos
          conductor: soloMios && usuarioId ? usuarioId : '',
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
  }, [filtros, usuarioId]);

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

  const conLugares = viajes.filter((v) => v.lugaresDisponibles > 0 && v.estado === 'programado').length;

  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 md:px-8 lg:grid-cols-[230px_1fr_270px]">
      <BarraLateral className="order-3 lg:order-1" />

      <section className="order-2 min-w-0">
        <h1 className="text-3xl">Viajes disponibles</h1>
        <Link
          to="/viajes/nuevo"
          className="mt-3 inline-block rounded-lg border border-indigo-700 bg-indigo-600 px-10 py-2 text-sm font-bold text-white shadow-sm hover:bg-indigo-700 hover:no-underline"
        >
          + Publicar viaje
        </Link>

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
            <>
              {/* Computadora: tabla como en el diseño */}
              <div className="hidden md:block">
                <table>
                  <thead>
                    <tr>
                      <th>Ruta</th>
                      <th>Fecha y salida</th>
                      <th>Precio</th>
                      <th>Lugares</th>
                      <th>Conductor</th>
                      <th>Estado</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {viajes.map((v) => (
                      <tr key={v.id} className="hover:bg-white/70">
                        <td className="font-bold text-indigo-600">{v.origen} → {v.destino}</td>
                        <td className="whitespace-nowrap">{v.fechaLegible}<br />{v.horaSalida} h</td>
                        <td>${v.precio}</td>
                        <td>{v.lugaresDisponibles}</td>
                        <td>{v.conductorNombre}</td>
                        <td><Estado estado={v.estado} /></td>
                        <td><BotonDetalle id={v.id} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Celular: tarjetas */}
              <div className="grid gap-3 md:hidden">
                {viajes.map((v) => (
                  <article key={v.id} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-indigo-100">
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="text-lg">{v.origen} → {v.destino}</h2>
                      <Estado estado={v.estado} />
                    </div>
                    <p className="mt-1 font-texto text-sm text-slate-600">
                      {v.fechaLegible} · Salida {v.horaSalida} · ${v.precio}
                    </p>
                    <p className="mb-3 font-texto text-sm text-slate-600">
                      {v.lugaresDisponibles} lugares · Conductor: {v.conductorNombre}
                    </p>
                    <BotonDetalle id={v.id} />
                  </article>
                ))}
              </div>
            </>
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
            <span className="font-bold text-indigo-600">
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

      <aside className="order-1 space-y-6 lg:order-3">
        <div className={`${panelAzul} hidden lg:block`}>
          <h2 className="text-2xl text-white">Resumen</h2>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className={cuadrito}>
              <p className="font-texto text-xs">Total de viajes</p>
              <p className="mt-4 text-2xl font-bold">{pagination.total}</p>
            </div>
            <div className="rounded-lg bg-indigo-300 p-3 text-indigo-700">
              <p className="font-texto text-xs">En esta página</p>
              <p className="mt-4 text-2xl font-bold">{viajes.length}</p>
            </div>
            <div className={cuadrito}>
              <p className="font-texto text-xs">Con lugares</p>
              <p className="mt-4 text-2xl font-bold">{conLugares}</p>
            </div>
          </div>
        </div>

        <div className={panelAzul}>
          <h2 className="text-2xl text-white">Filtros</h2>
          <div className="mt-2 space-y-3">
            <label className="block">
              <span className="mb-1 block font-texto text-sm text-white">Destino</span>
              <input
                name="destino"
                placeholder="Buscar por destino..."
                value={filtros.destino}
                onChange={handleChange}
                className={campoFiltro}
              />
            </label>
            <label className="block">
              <span className="mb-1 block font-texto text-sm text-white">Fecha</span>
              <input type="date" name="fecha" value={filtros.fecha} onChange={handleChange} className={campoFiltro} />
            </label>
            <label className="block">
              <span className="mb-1 block font-texto text-sm text-white">Precio máximo</span>
              <input
                type="number"
                name="precioMax"
                placeholder="Precio máximo ($)"
                min="0"
                value={filtros.precioMax}
                onChange={handleChange}
                className={campoFiltro}
              />
            </label>
            <label className="flex items-center gap-2 font-texto text-sm text-white">
              <input
                type="checkbox"
                name="soloDisponibles"
                checked={filtros.soloDisponibles}
                onChange={handleChange}
              />
              Solo con lugares
            </label>
            {usuarioId && (
              <label className="flex items-center gap-2 font-texto text-sm text-white">
                <input
                  type="checkbox"
                  name="soloMios"
                  checked={filtros.soloMios}
                  onChange={handleChange}
                />
                Solo mis viajes (conductor)
              </label>
            )}
            <button
              type="button"
              onClick={() => actualizarFiltros(filtrosIniciales)}
              className="w-full rounded-md border border-indigo-800 bg-indigo-600 px-3 py-2 text-left text-sm font-bold text-white hover:bg-indigo-700"
            >
              Limpiar filtros
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
