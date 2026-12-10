import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="mx-auto max-w-md px-4 py-16 text-center">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-5xl font-extrabold text-indigo-600">404</p>
        <h1 className="mt-3 text-xl font-bold text-slate-800">
          Página no encontrada
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          La página que buscas no existe en RaiTEC.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 hover:no-underline"
        >
          Volver al inicio
        </Link>
      </div>
    </main>
  );
}