import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { actualizarUsuario, listarCalificacionesRecibidas } from '../services/usuarios.service';

const caja = { padding: '1.5rem', maxWidth: '700px', margin: '0 auto' };
const campo = { display: 'flex', flexDirection: 'column', gap: '0.25rem', marginBottom: '0.75rem' };
const tarjeta = { border: '1px solid #ddd', borderRadius: '8px', padding: '0.75rem', marginBottom: '0.5rem' };

function estrellas(n) {
  return '★'.repeat(Math.round(n)) + '☆'.repeat(5 - Math.round(n));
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
    <section style={caja}>
      <h2>Mi perfil</h2>

      {!editando ? (
        <div style={tarjeta}>
          <p><strong>{usuario.nombre}</strong></p>
          <p>Número de control: {usuario.numeroControl}</p>
          <p>Correo: {usuario.correo}</p>
          <p>Teléfono: {usuario.telefono}</p>
          <p>Carrera: {usuario.carrera}</p>
          <p>
            Calificación: {estrellas(usuario.calificacionPromedio)} {usuario.calificacionPromedio}
            {' '}({usuario.totalCalificaciones} calificaciones)
          </p>
          <button type="button" onClick={abrirEdicion}>Editar perfil</button>
        </div>
      ) : (
        <form onSubmit={guardar} style={tarjeta} noValidate>
          <label style={campo}>
            Nombre
            <input value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
          </label>
          <label style={campo}>
            Teléfono
            <input
              value={form.telefono}
              inputMode="numeric"
              maxLength={10}
              onChange={(e) => setForm({ ...form, telefono: e.target.value })}
            />
          </label>
          <label style={campo}>
            Carrera
            <input value={form.carrera} onChange={(e) => setForm({ ...form, carrera: e.target.value })} />
          </label>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button type="submit">Guardar</button>
            <button type="button" onClick={() => setEditando(false)}>Cancelar</button>
          </div>
        </form>
      )}

      {mensaje.texto && <p style={{ color: mensaje.error ? 'crimson' : 'green' }}>{mensaje.texto}</p>}

      <h3>Calificaciones recibidas</h3>
      {cargando && <p>Cargando calificaciones...</p>}
      {errorCal && <p style={{ color: 'crimson' }}>{errorCal}</p>}
      {!cargando && !errorCal && calificaciones.length === 0 && (
        <p>Todavía no tienes calificaciones. Aparecen cuando terminas un viaje.</p>
      )}

      {!cargando && calificaciones.map((c) => (
        <div key={c._id} style={tarjeta}>
          <p>{estrellas(c.puntuacion)} — <strong>{c.autor?.nombre || 'Estudiante'}</strong></p>
          {c.comentario && <p>"{c.comentario}"</p>}
          {c.viaje && <p style={{ fontSize: '0.85rem' }}>{c.viaje.origen} → {c.viaje.destino}</p>}
        </div>
      ))}

      {paginacion.totalPages > 1 && (
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <button type="button" disabled={pagina <= 1} onClick={() => cambiarPagina(pagina - 1)}>Anterior</button>
          <span>Página {paginacion.page} de {paginacion.totalPages}</span>
          <button type="button" disabled={pagina >= paginacion.totalPages} onClick={() => cambiarPagina(pagina + 1)}>Siguiente</button>
        </div>
      )}
    </section>
  );
}
