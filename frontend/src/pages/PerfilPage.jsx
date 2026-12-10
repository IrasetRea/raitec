import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { actualizarUsuario, listarCalificacionesRecibidas } from '../services/usuarios.service';
import { Cargando, MensajeError, SinResultados } from '../components/EstadoVista';
import Estrellas from '../components/Estrellas';
import { alertaError, alertaExito, botonSecundario, campo, etiqueta, tarjeta } from '../components/ui';

function Dato({ titulo, valor }) {
  return (
    <div>
      <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">{titulo}</dt>
      <dd className="text-sm text-slate-800">{valor}</dd>
    </div>
  );
}

export default function PerfilPage() {
  const { usuario, setUsuario } = useAuth();

  const [editando, setEditando] = useState(false);
  const [form, setForm] = useState({ nombre: '', telefono: '', carrera: '' });
  const [mensaje, setMensaje] = useState({ texto: '', error: false });

  const [calificaciones, setCalificaciones] = useState([]);
  const [paginacion, setPaginacion] = useState({ page: 1, totalPages: 1, total: 0 });
  const [pagina, setPagina] = useState(1);
  const [cargando, setCargando] = useState(true);
  const [errorCal, setErrorCal] = useState('');

  // Carga las calificaciones recibidas cada vez que cambia la página
  useEffect(() => {
    let activo = true;
    listarCalificacionesRecibidas(usuario._id, pagina)
      .then((res) => {
        if (!activo) return;
        setCalificaciones(res.data);
        setPaginacion(res.pagination);
      })
      .catch((err) => activo && setErrorCal(err.message))
      .finally(() => activo && setCargando(false));
    return () => { activo = false; };
  }, [usuario._id, pagina]);

  function cambiarPagina(nueva) {
    setCargando(true);
    setErrorCal('');
    setPagina(nueva);
  }

  function abrirEdicion() {
    setForm({ nombre: usuario.nombre, telefono: usuario.telefono, carrera: usuario.carrera });
    setMensaje({ texto: '', error: false });
    setEditando(true);
  }

  async function guardar(e) {
    e.preventDefault();
    if (form.nombre.trim().length < 3) {
      setMensaje({ texto: 'El nombre debe tener al menos 3 caracteres', error: true });
      return;
    }
    if (!/^\d{10}$/.test(form.telefono)) {
      setMensaje({ texto: 'El teléfono debe tener 10 dígitos', error: true });
      return;
    }
    try {
      const actualizado = await actualizarUsuario(usuario._id, form);
      setUsuario(actualizado); // el nombre del menú se actualiza solo
      setEditando(false);
      setMensaje({ texto: 'Perfil actualizado', error: false });
    } catch (err) {
      setMensaje({ texto: err.message, error: true });
    }
  }

  return (
    <section className="mx-auto max-w-3xl space-y-6 px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-800">Mi perfil</h1>

      <div className={tarjeta}>
        {!editando ? (
          <>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-slate-800">{usuario.nombre}</h2>
                <p className="mt-1 flex items-center gap-2 text-sm text-slate-600">
                  <Estrellas valor={usuario.calificacionPromedio} />
                  {usuario.calificacionPromedio} · {usuario.totalCalificaciones} calificaciones
                </p>
              </div>
              <button type="button" onClick={abrirEdicion} className={botonSecundario}>Editar perfil</button>
            </div>
            <dl className="mt-5 grid gap-4 sm:grid-cols-2">
              <Dato titulo="Número de control" valor={usuario.numeroControl} />
              <Dato titulo="Correo" valor={usuario.correo} />
              <Dato titulo="Teléfono" valor={usuario.telefono} />
              <Dato titulo="Carrera" valor={usuario.carrera} />
            </dl>
          </>
        ) : (
          <form onSubmit={guardar} noValidate className="space-y-4">
            <div>
              <label htmlFor="nombre" className={etiqueta}>Nombre</label>
              <input id="nombre" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} className={campo} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="telefono" className={etiqueta}>Teléfono</label>
                <input
                  id="telefono"
                  value={form.telefono}
                  inputMode="numeric"
                  maxLength={10}
                  onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                  className={campo}
                />
              </div>
              <div>
                <label htmlFor="carrera" className={etiqueta}>Carrera</label>
                <input id="carrera" value={form.carrera} onChange={(e) => setForm({ ...form, carrera: e.target.value })} className={campo} />
              </div>
            </div>
            <div className="flex gap-2">
              <button type="submit" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
                Guardar
              </button>
              <button type="button" onClick={() => setEditando(false)} className={botonSecundario}>Cancelar</button>
            </div>
          </form>
        )}

        {mensaje.texto && (
          <p role="status" className={`mt-4 ${mensaje.error ? alertaError : alertaExito}`}>{mensaje.texto}</p>
        )}
      </div>

      <div>
        <h2 className="mb-3 text-lg font-semibold text-slate-800">Calificaciones recibidas</h2>

        {cargando && <Cargando mensaje="Cargando calificaciones..." />}
        <MensajeError error={errorCal} />
        {!cargando && !errorCal && calificaciones.length === 0 && (
          <SinResultados
            titulo="Todavía no tienes calificaciones"
            descripcion="Aparecen cuando terminas un viaje y te califican."
          />
        )}

        {!cargando && (
          <ul className="space-y-3">
            {calificaciones.map((c) => (
              <li key={c._id} className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-medium text-slate-800">{c.autor?.nombre || 'Estudiante'}</span>
                  <Estrellas valor={c.puntuacion} tamano="text-base" />
                </div>
                {c.comentario && <p className="mt-1 text-sm text-slate-600">"{c.comentario}"</p>}
                {c.viaje && <p className="mt-1 text-xs text-slate-500">{c.viaje.origen} → {c.viaje.destino}</p>}
              </li>
            ))}
          </ul>
        )}

        {paginacion.totalPages > 1 && (
          <div className="mt-4 flex items-center justify-center gap-3 text-sm">
            <button type="button" disabled={pagina <= 1} onClick={() => cambiarPagina(pagina - 1)} className={`${botonSecundario} disabled:opacity-40`}>
              Anterior
            </button>
            <span className="text-slate-600">Página {paginacion.page} de {paginacion.totalPages}</span>
            <button type="button" disabled={pagina >= paginacion.totalPages} onClick={() => cambiarPagina(pagina + 1)} className={`${botonSecundario} disabled:opacity-40`}>
              Siguiente
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
