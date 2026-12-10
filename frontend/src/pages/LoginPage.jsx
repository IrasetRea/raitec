import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { alertaError, botonPrincipal, campo, etiqueta, tarjeta } from '../components/ui';

export default function LoginPage() {
  const { usuario, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ correo: '', password: '' });
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  // Si ya hay sesión, no tiene caso mostrar el login
  if (usuario) return <Navigate to="/viajes" replace />;

  function cambiar(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function enviar(e) {
    e.preventDefault();
    setError('');

    if (!form.correo.trim() || !form.password) {
      setError('Escribe tu correo y tu contraseña');
      return;
    }

    setEnviando(true);
    try {
      await login(form.correo.trim(), form.password);
      // Regresa a la página que quería ver antes de iniciar sesión
      navigate(location.state?.desde || '/viajes', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <section className="mx-auto max-w-md px-4 py-10">
      <div className={tarjeta}>
        <h1 className="text-2xl font-bold text-slate-800">Iniciar sesión</h1>
        <p className="mt-1 text-sm text-slate-500">Entra para publicar viajes o apartar tu lugar.</p>

        <form onSubmit={enviar} noValidate className="mt-6 space-y-4">
          <div>
            <label htmlFor="correo" className={etiqueta}>Correo</label>
            <input id="correo" type="email" name="correo" value={form.correo} onChange={cambiar} autoComplete="email" className={campo} />
          </div>
          <div>
            <label htmlFor="password" className={etiqueta}>Contraseña</label>
            <input id="password" type="password" name="password" value={form.password} onChange={cambiar} autoComplete="current-password" className={campo} />
          </div>

          {error && <p role="alert" className={alertaError}>{error}</p>}

          <button type="submit" disabled={enviando} className={botonPrincipal}>
            {enviando ? 'Entrando...' : 'Entrar'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          ¿No tienes cuenta?{' '}
          <Link to="/registro" className="font-medium text-indigo-600 hover:underline">Regístrate</Link>
        </p>
      </div>
    </section>
  );
}
