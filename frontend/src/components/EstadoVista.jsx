export function Cargando({ mensaje = 'Cargando información...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-slate-600">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent mb-3" />
      <p className="text-sm font-medium">{mensaje}</p>
    </div>
  );
}

export function MensajeError({ error, onReintentar }) {
  if (!error) return null;
  return (
    <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-700 my-4">
      <p className="font-medium text-sm">{error}</p>
      {onReintentar && (
        <button
          onClick={onReintentar}
          className="mt-2 border-rose-300 text-xs font-semibold text-rose-700 hover:bg-rose-100"
        >
          Intentar de nuevo
        </button>
      )}
    </div>
  );
}

export function SinResultados({ titulo = 'Sin resultados', descripcion }) {
  return (
    <div className="rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-indigo-100 my-4">
      <p className="font-semibold text-slate-700">{titulo}</p>
      {descripcion && <p className="text-sm text-slate-500 mt-1">{descripcion}</p>}
    </div>
  );
}