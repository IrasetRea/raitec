import { Link } from 'react-router-dom';
import { tarjeta } from '../components/ui';

export default function NotFoundPage() {
  return (
    <section className="mx-auto max-w-md px-4 py-16 text-center">
      <div className={tarjeta}>
        <p className="text-6xl font-bold text-indigo-500">404</p>
        <h1 className="mt-2">Página no encontrada</h1>
        <p className="mt-2 font-texto text-slate-600">La página que buscas no existe en RaiTEC.</p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-lg border border-indigo-700 bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 hover:no-underline"
        >
          Volver al inicio
        </Link>
      </div>
    </section>
  );
}
