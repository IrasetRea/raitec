import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          TecNM Campus Purísima del Rincón
        </span>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-800">
          RaiTEC
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-base text-slate-600">
          Plataforma para compartir traslados entre estudiantes del Tec Purísima de forma rápida y segura.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/viajes"
            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 hover:no-underline"
          >
            Ver viajes disponibles
          </Link>
          <Link
            to="/viajes/nuevo"
            className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:no-underline"
          >
            Publicar un viaje
          </Link>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-semibold text-slate-800">1. Busca tu ruta</h2>
          <p className="mt-1 text-sm text-slate-600">
            Filtra viajes por destino, fecha, precio máximo o lugares disponibles.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-semibold text-slate-800">2. Reserva tu lugar</h2>
          <p className="mt-1 text-sm text-slate-600">
            Aparta tu asiento y comunícate con el conductor directo por WhatsApp.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-semibold text-slate-800">3. Califica el viaje</h2>
          <p className="mt-1 text-sm text-slate-600">
            Al finalizar el recorrido, deja tu reseña para mantener la confianza en la comunidad.
          </p>
        </div>
      </div>
    </main>
  );
}