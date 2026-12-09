import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const caja = { padding: '1.5rem', maxWidth: '480px', margin: '0 auto' };
const campo = { display: 'flex', flexDirection: 'column', gap: '0.25rem', marginBottom: '0.75rem' };
const errorCampo = { color: 'crimson', fontSize: '0.85rem' };

const VACIO = { nombre: '', numeroControl: '', correo: '', telefono: '', carrera: '', password: '', confirmar: '' };

// Las mismas reglas que valida Joi en el backend, para avisar antes de enviar
function validar(f) {
  const e = {};
  if (f.nombre.trim().length < 3) e.nombre = 'Mínimo 3 caracteres';
  if (!/^[a-zA-Z0-9]{6,12}$/.test(f.numeroControl.trim())) e.numeroControl = 'De 6 a 12 letras o números';
  if (!/^\S+@\S+\.\S+$/.test(f.correo.trim())) e.correo = 'Correo no válido';
  if (!/^\d{10}$/.test(f.telefono)) e.telefono = 'Deben ser 10 dígitos';
  if (f.carrera.trim().length < 3) e.carrera = 'Escribe tu carrera';
  if (f.password.length < 8) e.password = 'Mínimo 8 caracteres';
  if (f.confirmar !== f.password) e.confirmar = 'Las contraseñas no coinciden';
  return e;
}

export default function RegistroPage() {
  const { usuario, registro } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState(VACIO);
  const [errores, setErrores] = useState({});
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  if (usuario) return <Navigate to="/viajes" replace />;

  function cambiar(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function enviar(e) {
    e.preventDefault();
    setError('');
    const encontrados = validar(form);
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) return;

    setEnviando(true);
    try {
      const datos = { ...form };
      delete datos.confirmar; // "confirmar" solo sirve aquí, no se manda a la API
      await registro({ ...datos, nombre: datos.nombre.trim(), correo: datos.correo.trim() });
      navigate('/viajes', { replace: true });
    } catch (err) {
      // Aquí llegan los 400 (datos inválidos) y 409 (correo o número repetido)
      setError(err.message);
    } finally {
      setEnviando(false);
    }
  }

  // Ayuda para no repetir el mismo bloque de cada campo
  function input(nombre, etiqueta, tipo = 'text', extra = {}) {
    return (
      <div style={campo}>
        <label htmlFor={nombre}>{etiqueta}</label>
        <input
          id={nombre}
          type={tipo}
          name={nombre}
          value={form[nombre]}
          onChange={cambiar}
          aria-invalid={Boolean(errores[nombre])}
          aria-describedby={errores[nombre] ? `${nombre}-error` : undefined}
          {...extra}
        />
        {errores[nombre] && <span id={`${nombre}-error`} style={errorCampo}>{errores[nombre]}</span>}
      </div>
    );
  }

  return (
    <section style={caja}>
      <h2>Crear cuenta</h2>
      <p>Solo para estudiantes del Tec Purísima.</p>
      <form onSubmit={enviar} noValidate>
        {input('nombre', 'Nombre completo', 'text', { autoComplete: 'name' })}
        {input('numeroControl', 'Número de control')}
        {input('correo', 'Correo', 'email', { autoComplete: 'email' })}
        {input('telefono', 'Teléfono (WhatsApp, 10 dígitos)', 'tel', { inputMode: 'numeric', maxLength: 10 })}
        {input('carrera', 'Carrera')}
        {input('password', 'Contraseña', 'password', { autoComplete: 'new-password' })}
        {input('confirmar', 'Confirmar contraseña', 'password', { autoComplete: 'new-password' })}

        {error && <p style={{ color: 'crimson' }}>{error}</p>}

        <button type="submit" disabled={enviando}>
          {enviando ? 'Creando cuenta...' : 'Registrarme'}
        </button>
      </form>
      <p>¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
    </section>
  );
}
