import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>RaiTEC</h1>
      <p>Plataforma para compartir traslados entre estudiantes del Tec Purísima.</p>
      <Link to="/viajes">Ver viajes disponibles</Link>
    </main>
  );
}