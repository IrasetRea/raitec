// Muestra una calificación como estrellas.
// Si recibe onChange, las estrellas se pueden elegir con un clic.
export default function Estrellas({ valor = 0, onChange, tamano = 'text-lg' }) {
  const redondeado = Math.round(valor);

  if (!onChange) {
    return (
      <span className={`${tamano} text-amber-400`} aria-label={`${valor} de 5 estrellas`}>
        {'★'.repeat(redondeado)}
        <span className="text-slate-300">{'★'.repeat(5 - redondeado)}</span>
      </span>
    );
  }

  return (
    <div role="radiogroup" aria-label="Puntuación" className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          role="radio"
          aria-checked={valor === n}
          aria-label={`${n} ${n === 1 ? 'estrella' : 'estrellas'}`}
          onClick={() => onChange(n)}
          className={`text-2xl transition hover:scale-110 ${n <= valor ? 'text-amber-400' : 'text-slate-300'}`}
        >
          ★
        </button>
      ))}
    </div>
  );
}
