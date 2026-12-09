import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-5xl font-bold text-indigo-600">404</h1>
      <p className="text-xl font-semibold text-slate-800 mt-2">Página no encontrada</p>
      <p className="text-sm text-slate-500 mt-1 mb-6">
        La ruta que buscas no existe en RaiTEC.
      </p>
      <Link
        to="/viajes"
        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
      >
        Volver a viajes
      </Link>
    </div>
  );
}