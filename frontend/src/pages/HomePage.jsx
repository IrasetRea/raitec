import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import BarraLateral from '../components/BarraLateral';
import { cuadrito, panelAzul } from '../components/ui';

const pasos = [
  { numero: 1, titulo: 'Publica tu viaje', texto: 'Si tienes carro, registra tu vehículo y publica de dónde sales, a qué hora y cuánto cobras.' },
  { numero: 2, titulo: 'Aparta tu lugar', texto: 'Busca un viaje por destino, fecha o precio y aparta tu lugar con un clic.' },
  { numero: 3, titulo: 'Ponte de acuerdo', texto: 'Contacta al conductor por WhatsApp para confirmar el punto de encuentro.' },
  { numero: 4, titulo: 'Califica', texto: 'Al terminar, califica al conductor o a tus pasajeros para que todos viajen seguros.' },
];

export default function HomePage() {
  const { usuario } = useAuth();

  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 md:px-8 lg:grid-cols-[230px_1fr_270px]">
      <BarraLateral className="order-2 lg:order-1" />

      <section className="order-1 space-y-6 lg:order-2">
        <div className="rounded-3xl bg-white p-8 shadow-md ring-1 ring-indigo-100">
          <p className="text-sm font-bold uppercase tracking-wider text-indigo-500">Tec Purísima</p>
          <h1 className="mt-1 text-4xl font-bold text-indigo-600">Bienvenido a RaiTEC</h1>
          <p className="mt-3 font-texto text-slate-700">
            La plataforma para compartir traslados entre estudiantes del Tec. Encuentra un raite para llegar
            a clases o comparte los lugares libres de tu carro.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/viajes"
              className="rounded-lg border border-indigo-700 bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-indigo-700 hover:no-underline"
            >
              Ver viajes disponibles
            </Link>
            <Link
              to={usuario ? '/viajes/nuevo' : '/registro'}
              className="rounded-lg border border-indigo-200 bg-white px-5 py-2.5 text-sm font-bold text-indigo-600 shadow-sm hover:bg-indigo-50 hover:no-underline"
            >
              {usuario ? '+ Publicar viaje' : 'Crear mi cuenta'}
            </Link>
          </div>
        </div>

        <div>
          <h2 className="mb-3 text-2xl">¿Cómo funciona?</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {pasos.map((p) => (
              <article key={p.numero} className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-indigo-100">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-lg font-bold text-white">
                  {p.numero}
                </span>
                <div>
                  <h3>{p.titulo}</h3>
                  <p className="mt-1 font-texto text-sm text-slate-600">{p.texto}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <aside className="order-3 space-y-6">
        <div className={panelAzul}>
          <h2 className="text-2xl text-white">En RaiTEC</h2>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className={cuadrito}>
              <p className="font-texto text-xs">Pagos</p>
              <p className="mt-3 text-lg font-bold">En efectivo</p>
            </div>
            <div className={cuadrito}>
              <p className="font-texto text-xs">Contacto</p>
              <p className="mt-3 text-lg font-bold">WhatsApp</p>
            </div>
            <div className={`${cuadrito} col-span-2`}>
              <p className="font-texto text-xs">Solo para</p>
              <p className="mt-2 text-lg font-bold">Estudiantes del Tec</p>
            </div>
          </div>
        </div>

        <div className={panelAzul}>
          <h2 className="text-2xl text-white">Consejos</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 font-texto text-sm text-indigo-50">
            <li>Llega 5 minutos antes al punto de salida.</li>
            <li>Si ya no vas, cancela tu lugar para que otro lo use.</li>
            <li>Revisa la calificación del conductor.</li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
