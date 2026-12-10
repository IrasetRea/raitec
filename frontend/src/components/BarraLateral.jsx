// Barra lateral azul marino con la frase de la semana y un dibujo,
// igual que en los proyectos de 1er y 2do parcial.
const frases = [
  'Compartir el viaje ahorra dinero, gasolina y hace la ruta más divertida.',
  'Llegar temprano al Tec es más fácil cuando alguien te da raite.',
  'Un buen pasajero es puntual; un buen conductor maneja con cuidado.',
];

// Cambia de frase cada semana del año
const semana = Math.floor(Date.now() / (7 * 24 * 60 * 60 * 1000));
const frase = frases[semana % frases.length];

export default function BarraLateral({ className = '' }) {
  return (
    <aside className={`bg-indigo-600 p-5 text-white shadow-md ${className}`}>
      <h2 className="text-xl font-bold leading-tight text-white">Frase de la semana</h2>
      <p className="mt-2 font-texto text-sm leading-snug text-indigo-50">{frase}</p>
      <Dibujo />
    </aside>
  );
}

// Carrito de noche con estrellas (dibujo propio en SVG)
function Dibujo() {
  return (
    <svg viewBox="0 0 200 150" role="img" aria-label="Carro de RaiTEC" className="mt-5 w-full rounded-md">
      <rect width="200" height="150" fill="#1b3c69" />
      <path d="M0 40 Q50 20 100 40 T200 40" stroke="#4f86c6" strokeWidth="6" fill="none" opacity=".5" />
      <path d="M0 60 Q50 45 100 62 T200 58" stroke="#6f9bd3" strokeWidth="4" fill="none" opacity=".35" />
      <g fill="#ffffff">
        <path d="M30 22 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2z" />
        <path d="M168 18 l1.5 4.5 4.5 1.5 -4.5 1.5 -1.5 4.5 -1.5 -4.5 -4.5 -1.5 4.5 -1.5z" />
        <path d="M140 70 l1.2 3.6 3.6 1.2 -3.6 1.2 -1.2 3.6 -1.2 -3.6 -3.6 -1.2 3.6 -1.2z" />
        <circle cx="70" cy="18" r="1.5" />
        <circle cx="185" cy="80" r="1.5" />
        <circle cx="15" cy="75" r="1.2" />
      </g>
      <rect y="122" width="200" height="28" fill="#163156" />
      <g stroke="#ffffff" strokeWidth="3" strokeDasharray="14 12" opacity=".7">
        <line x1="0" y1="137" x2="200" y2="137" />
      </g>
      <g transform="translate(42 72)">
        <path d="M8 40 L14 22 Q18 12 30 12 L80 12 Q92 12 98 22 L108 36 Q118 38 118 48 L118 54 L0 54 L0 46 Q0 40 8 40z" fill="#dbe9f8" />
        <path d="M24 16 L76 16 Q86 16 90 24 L96 36 L18 36z" fill="#92b5e1" />
        <line x1="56" y1="16" x2="56" y2="36" stroke="#dbe9f8" strokeWidth="3" />
        <rect x="102" y="40" width="10" height="5" rx="2" fill="#ffd54f" />
        <circle cx="28" cy="54" r="11" fill="#112643" />
        <circle cx="28" cy="54" r="4.5" fill="#b7d0ee" />
        <circle cx="90" cy="54" r="11" fill="#112643" />
        <circle cx="90" cy="54" r="4.5" fill="#b7d0ee" />
        <text x="58" y="48" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#234b80" fontFamily="Comic Sans MS, cursive">RaiTEC</text>
      </g>
    </svg>
  );
}
