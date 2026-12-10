import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { alertaError, botonPrincipal, campo, errorCampo, etiqueta, tarjeta } from '../components/ui';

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
  function input(nombre, texto, tipo = 'text', extra = {}) {
    return (
      <div>
        <label htmlFor={nombre} className={etiqueta}>{texto}</label>
        <input
          id={nombre}
          type={tipo}
          name={nombre}
          value={form[nombre]}
          onChange={cambiar}
          aria-invalid={Boolean(errores[nombre])}
          aria-describedby={errores[nombre] ? `${nombre}-error` : undefined}
          className={campo}
          {...extra}
        />
        {errores[nombre] && <span id={`${nombre}-error`} className={errorCampo}>{errores[nombre]}</span>}
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-lg px-4 py-10">
      <div className={tarjeta}>
        <h1 className="text-2xl font-bold text-slate-800">Crear cuenta</h1>
        <p className="mt-1 text-sm text-slate-500">Solo para estudiantes del Tec Purísima.</p>

        <form onSubmit={enviar} noValidate className="mt-6 space-y-4">
          {input('nombre', 'Nombre completo', 'text', { autoComplete: 'name' })}
          <div className="grid gap-4 sm:grid-cols-2">
            {input('numeroControl', 'Número de control')}
            {input('telefono', 'Teléfono (WhatsApp)', 'tel', { inputMode: 'numeric', maxLength: 10 })}
          </div>
          {input('correo', 'Correo', 'email', { autoComplete: 'email' })}
          {input('carrera', 'Carrera')}
          <div className="grid gap-4 sm:grid-cols-2">
            {input('password', 'Contraseña', 'password', { autoComplete: 'new-password' })}
            {input('confirmar', 'Confirmar contraseña', 'password', { autoComplete: 'new-password' })}
          </div>

          {error && <p role="alert" className={alertaError}>{error}</p>}

          <button type="submit" disabled={enviando} className={botonPrincipal}>
            {enviando ? 'Creando cuenta...' : 'Registrarme'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" className="font-medium text-indigo-600 hover:underline">Inicia sesión</Link>
        </p>
      </div>
    </section>
  );
}
