// Clases de Tailwind que se repiten en los formularios y tarjetas,
// para que todas las pantallas se vean iguales

export const tarjeta = 'rounded-2xl border border-slate-200 bg-white p-6 shadow-sm';

export const etiqueta = 'mb-1 block text-sm font-medium text-slate-700';

export const campo =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none ' +
  'focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 aria-[invalid=true]:border-rose-400';

export const errorCampo = 'mt-1 block text-xs text-rose-600';

export const botonPrincipal =
  'w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white ' +
  'hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50';

export const botonSecundario =
  'rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100';

export const alertaError = 'rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700';

export const alertaExito = 'rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700';
