import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { cambiarEstadoViaje, eliminarViaje, obtenerViaje } from '../services/viajes.service';
import { crearReserva } from '../services/reservas.service';
import { Cargando, MensajeError, SinResultados } from '../components/EstadoVista';
import BotonWhatsApp from '../components/BotonWhatsApp';
import { alertaError, alertaExito, botonPeligro, botonSecundario, cuadrito, panelAzul, tarjeta } from '../components/ui';

const colorEstado = {
  programado: 'bg-emerald-100 text-emerald-800',
  en_curso: 'bg-amber-100 text-amber-800',
  finalizado: 'bg-slate-200 text-slate-700',
  cancelado: 'bg-rose-100 text-rose-800',
};

export default function ViajeDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { usuario } = useAuth();
  const usuarioId = usuario?._id || usuario?.id;

  const [viaje, setViaje] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [mensajeAccion, setMensajeAccion] = useState('');
  const [reservando, setReservando] = useState(false);
  const [errorReserva, setErrorReserva] = useState('');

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

  const handleApartar = async () => {
    try {
      setReservando(true);
      setErrorReserva('');
      await crearReserva(viaje._id || id);
      navigate('/mis-reservas');
    } catch (err) {
      setErrorReserva(err.message || 'No se pudo apartar el lugar.');
    } finally {
      setReservando(false);
    }
  };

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

  const contenedor = 'mx-auto max-w-5xl px-4 py-8 md:px-8';
  if (cargando) return <div className={contenedor}><Cargando mensaje="Cargando detalle del viaje..." /></div>;
  if (error) return <div className={contenedor}><MensajeError error={error} /></div>;
  if (!viaje) return <div className={contenedor}><SinResultados titulo="Viaje no encontrado" /></div>;

  const esConductor = Boolean(usuarioId && String(viaje.conductorId) === String(usuarioId));
  const puedeReservarBase =
    Boolean(usuarioId) &&
    !esConductor &&
    viaje.estado === 'programado' &&
    viaje.lugaresDisponibles > 0;

  const exito = mensajeAccion.startsWith('Estado actualizado');

  // Reglas de fechas (las mismas que valida la API)
  const hoy = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD
  const diaViaje = String(viaje.fecha).slice(0, 10);
  const salidaPaso = new Date(`${diaViaje}T${viaje.horaSalida}:00`) <= new Date();
  const puedeIniciar = viaje.estado === 'programado' && diaViaje <= hoy;
  const puedeFinalizar = viaje.estado === 'en_curso';
  const puedeCancelar = viaje.estado === 'programado';

  return (
    <section className="mx-auto grid max-w-5xl gap-6 px-4 py-8 md:px-8 lg:grid-cols-[1fr_300px]">
      <div className="space-y-4">
        <Link to="/viajes" className="text-sm font-bold">← Volver al listado</Link>

        <div className={tarjeta}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h1 className="text-3xl">{viaje.origen} → {viaje.destino}</h1>
            <span className={`rounded-full px-3 py-1 text-sm font-bold ${colorEstado[viaje.estado] || colorEstado.finalizado}`}>
              {viaje.estado === 'en_curso' ? 'en curso' : viaje.estado}
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className={cuadrito}>
              <p className="font-texto text-xs">Fecha</p>
              <p className="mt-2 font-bold">{viaje.fechaLegible}</p>
            </div>
            <div className={cuadrito}>
              <p className="font-texto text-xs">Salida</p>
              <p className="mt-2 font-bold">{viaje.horaSalida}</p>
            </div>
            <div className={cuadrito}>
              <p className="font-texto text-xs">Precio</p>
              <p className="mt-2 font-bold">${viaje.precio}</p>
            </div>
            <div className={cuadrito}>
              <p className="font-texto text-xs">Lugares</p>
              <p className="mt-2 font-bold">{viaje.lugaresDisponibles}</p>
            </div>
          </div>

          <dl className="mt-5 grid gap-3 font-texto text-sm sm:grid-cols-2">
            <div>
              <dt className="font-sans font-bold text-indigo-600">Conductor</dt>
              <dd className="text-slate-700">{viaje.conductorNombre}</dd>
            </div>
            <div>
              <dt className="font-sans font-bold text-indigo-600">Vehículo</dt>
              <dd className="text-slate-700">{viaje.vehiculoEtiqueta}</dd>
            </div>
          </dl>

          {errorReserva && <p className={`${alertaError} mt-4`}>{errorReserva}</p>}

          {puedeReservarBase && salidaPaso && (
            <p className={`${alertaError} mt-4`}>La hora de salida de este viaje ya pasó; ya no se puede apartar.</p>
          )}

          {puedeReservarBase && !salidaPaso && (
            <button
              type="button"
              onClick={handleApartar}
              disabled={reservando}
              className="mt-5 rounded-lg border border-indigo-700 bg-indigo-600 px-8 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-50"
            >
              {reservando ? 'Apartando lugar...' : 'Apartar lugar'}
            </button>
          )}

          {!usuarioId && viaje.estado === 'programado' && (
            <p className="mt-5 font-texto text-sm text-slate-700">
              <Link to="/login" className="font-sans font-bold">Inicia sesión</Link> para apartar un lugar.
            </p>
          )}

          {usuarioId && viaje.estado === 'finalizado' && (
            <Link
              to={`/viajes/${viaje.id}/calificar`}
              className="mt-5 inline-block rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-amber-600 hover:no-underline"
            >
              Calificar a quienes viajaron
            </Link>
          )}
        </div>
      </div>

      <aside className="space-y-6 lg:pt-9">
        {usuarioId && !esConductor && viaje.conductorTelefono && viaje.estado !== 'cancelado' && (
          <div className={panelAzul}>
            <h2 className="text-xl text-white">¿Dudas del viaje?</h2>
            <p className="mt-1 mb-3 font-texto text-sm text-indigo-50">Escríbele al conductor para ponerse de acuerdo.</p>
            <BotonWhatsApp telefono={viaje.conductorTelefono} />
          </div>
        )}

        {esConductor && (
          <div className={panelAzul}>
            <h2 className="text-xl text-white">Tu viaje</h2>
            <ol className="mt-1 mb-3 list-decimal space-y-0.5 pl-5 font-texto text-sm text-indigo-50">
              <li>El día del viaje, presiona <b>Iniciar viaje</b>.</li>
              <li>Al llegar al destino, presiona <b>Finalizar viaje</b>.</li>
              <li>Después, conductor y pasajeros se califican.</li>
            </ol>
            {mensajeAccion && (
              <p className={`${exito ? alertaExito : alertaError} mb-3`}>{mensajeAccion}</p>
            )}
            <div className="grid gap-2">
              {viaje.estado === 'programado' && !puedeIniciar && (
                <p className="rounded-md bg-indigo-100 px-3 py-2 text-xs text-indigo-700">
                  Podrás iniciar el viaje el {viaje.fechaLegible}.
                </p>
              )}
              {viaje.estado === 'programado' && (
              <Link
                to={`/viajes/${viaje.id}/editar`}
                className="rounded-md bg-white px-3 py-2 text-center text-sm font-bold text-indigo-600 hover:bg-indigo-50 hover:no-underline"
              >
                Editar viaje
              </Link>
              )}
              <button
                type="button"
                className="rounded-md border border-indigo-800 bg-indigo-600 px-3 py-2 text-sm font-bold text-white hover:bg-indigo-700"
                disabled={!puedeIniciar}
                title={viaje.estado === 'programado' && !puedeIniciar ? 'Se habilita el día del viaje' : ''}
                onClick={() => handleEstado('en_curso')}
              >
                Iniciar viaje
              </button>
              <button
                type="button"
                className="rounded-md border border-indigo-800 bg-indigo-600 px-3 py-2 text-sm font-bold text-white hover:bg-indigo-700"
                disabled={!puedeFinalizar}
                onClick={() => handleEstado('finalizado')}
              >
                Finalizar viaje
              </button>
              <button type="button" className={botonSecundario} disabled={!puedeCancelar} onClick={() => handleEstado('cancelado')}>
                Cancelar viaje
              </button>
              <button type="button" className={botonPeligro} onClick={handleEliminar}>
                Eliminar viaje
              </button>
            </div>
          </div>
        )}

        {!esConductor && mensajeAccion && <p className={alertaError}>{mensajeAccion}</p>}
      </aside>
    </section>
  );
}
