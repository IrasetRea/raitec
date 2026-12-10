import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { obtenerViaje } from '../services/viajes.service';
import {
  crearCalificacion,
  listarCalificacionesDeViaje,
  listarPasajerosDeViaje,
} from '../services/calificaciones.service';
import { Cargando, MensajeError, SinResultados } from '../components/EstadoVista';
import Estrellas from '../components/Estrellas';
import { alertaError, alertaExito, campo, tarjeta } from '../components/ui';

// Formulario para calificar a UNA persona del viaje
function FormularioCalificacion({ viajeId, persona, rol, yaCalificada, onListo }) {
  const [puntuacion, setPuntuacion] = useState(0);
  const [comentario, setComentario] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState('');

  async function enviar(e) {
    e.preventDefault();
    setError('');
    if (puntuacion < 1) {
      setError('Elige de 1 a 5 estrellas');
      return;
    }
    setEnviando(true);
    try {
      await crearCalificacion({ viaje: viajeId, calificado: persona._id, puntuacion, comentario: comentario.trim() });
      onListo(persona._id);
    } catch (err) {
      // 400 (datos), 403 (no participó), 404 (no existe) o 409 (ya calificó / viaje no finalizado)
      setError(err.message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className={tarjeta}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold text-slate-800">{persona.nombre}</h2>
        <span className="text-xs font-medium uppercase tracking-wide text-slate-500">{rol}</span>
      </div>

      {yaCalificada ? (
        <p className={`mt-3 ${alertaExito}`}>Ya calificaste a esta persona. ¡Gracias!</p>
      ) : (
        <form onSubmit={enviar} className="mt-3 space-y-3" noValidate>
          <Estrellas valor={puntuacion} onChange={setPuntuacion} />
          <div>
            <label htmlFor={`comentario-${persona._id}`} className="sr-only">Comentario</label>
            <textarea
              id={`comentario-${persona._id}`}
              value={comentario}
              onChange={(e) => setComentario(e.target.value)}
              maxLength={300}
              rows={2}
              placeholder="Comentario opcional (máximo 300 caracteres)"
              className={campo}
            />
          </div>
          {error && <p role="alert" className={alertaError}>{error}</p>}
          <button
            type="submit"
            disabled={enviando}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            {enviando ? 'Enviando...' : 'Enviar calificación'}
          </button>
        </form>
      )}
    </div>
  );
}

export default function CalificarViajePage() {
  const { id } = useParams();
  const { usuario } = useAuth();
  const [viaje, setViaje] = useState(null);
  const [personas, setPersonas] = useState([]); // [{ persona, rol }]
  const [calificadas, setCalificadas] = useState([]); // ids ya calificados por mí
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let activo = true;
    Promise.all([obtenerViaje(id), listarPasajerosDeViaje(id), listarCalificacionesDeViaje(id, usuario._id)])
      .then(([v, pasajeros, mias]) => {
        if (!activo) return;
        setViaje(v);
        const conductor = { _id: v.conductorId, nombre: v.conductorNombre };
        const todos = [
          { persona: conductor, rol: 'Conductor' },
          ...pasajeros.filter(Boolean).map((p) => ({ persona: p, rol: 'Pasajero' })),
        ];
        setPersonas(todos);
        setCalificadas(mias.map((c) => String(c.calificado?._id || c.calificado)));
      })
      .catch((err) => activo && setError(err.message))
      .finally(() => activo && setCargando(false));
    return () => { activo = false; };
  }, [id, usuario._id]);

  if (cargando) return <Cargando mensaje="Cargando el viaje..." />;
  if (error) return <div className="mx-auto max-w-2xl px-4 py-8"><MensajeError error={error} /></div>;

  const yo = String(usuario._id);
  const participe = personas.some((p) => String(p.persona._id) === yo);
  const otros = personas.filter((p) => String(p.persona._id) !== yo);

  let aviso = '';
  if (viaje.estado !== 'finalizado') aviso = 'Podrás calificar cuando el conductor marque el viaje como finalizado.';
  else if (!participe) aviso = 'Solo pueden calificar quienes participaron en este viaje.';

  return (
    <section className="mx-auto max-w-2xl space-y-4 px-4 py-8">
      <Link to={`/viajes/${id}`} className="text-sm text-indigo-600 hover:underline">← Volver al viaje</Link>
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Calificar viaje</h1>
        <p className="text-sm text-slate-500">
          {viaje.origen} → {viaje.destino} · {viaje.fechaLegible} {viaje.horaSalida}
        </p>
      </div>

      {aviso ? (
        <SinResultados titulo="Todavía no puedes calificar" descripcion={aviso} />
      ) : otros.length === 0 ? (
        <SinResultados titulo="No hay a quién calificar" descripcion="Nadie más participó en este viaje." />
      ) : (
        otros.map(({ persona, rol }) => (
          <FormularioCalificacion
            key={persona._id}
            viajeId={id}
            persona={persona}
            rol={rol}
            yaCalificada={calificadas.includes(String(persona._id))}
            onListo={(personaId) => setCalificadas((prev) => [...prev, String(personaId)])}
          />
        ))
      )}
    </section>
  );
}
