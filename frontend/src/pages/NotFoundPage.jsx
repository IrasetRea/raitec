import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif', textAlign: 'center' }}>
      <h1>404</h1>
      <p>La página que buscas no existe en RaiTEC.</p>
      <Link to="/">Volver al inicio</Link>
    </main>
  );
}