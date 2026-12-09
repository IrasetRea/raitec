import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const caja = { padding: '1.5rem', maxWidth: '420px', margin: '0 auto' };
const campo = { display: 'flex', flexDirection: 'column', gap: '0.25rem', marginBottom: '0.75rem' };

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
    <section style={caja}>
      <h2>Iniciar sesión</h2>
      <form onSubmit={enviar} noValidate>
        <label style={campo}>
          Correo
          <input type="email" name="correo" value={form.correo} onChange={cambiar} autoComplete="email" />
        </label>
        <label style={campo}>
          Contraseña
          <input type="password" name="password" value={form.password} onChange={cambiar} autoComplete="current-password" />
        </label>

        {error && <p style={{ color: 'crimson' }}>{error}</p>}

        <button type="submit" disabled={enviando}>
          {enviando ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
      <p>¿No tienes cuenta? <Link to="/registro">Regístrate</Link></p>
    </section>
  );
}
