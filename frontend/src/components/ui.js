// Clases de Tailwind que se repiten en los formularios y tarjetas,
// para que todas las pantallas se vean iguales.
// Los colores "indigo" y "slate" son los azules del tema (ver index.css).

export const tarjeta = 'rounded-3xl bg-white p-6 shadow-md ring-1 ring-indigo-100';

export const etiqueta = 'mb-1 block text-sm font-bold text-indigo-600';

export const campo =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-texto text-sm text-slate-800 outline-none ' +
  'focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 aria-[invalid=true]:border-rose-400';

export const errorCampo = 'mt-1 block text-xs text-rose-600';

export const botonPrincipal =
  'w-full rounded-lg border border-indigo-700 bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm ' +
  'hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50';

export const botonSecundario =
  'rounded-lg border border-indigo-200 bg-white px-4 py-2 text-sm font-bold text-indigo-600 shadow-sm hover:bg-indigo-50';

export const botonPeligro =
  'rounded-lg border border-rose-300 bg-white px-3 py-2 text-sm font-bold text-rose-700 shadow-sm hover:bg-rose-50';

export const alertaError = 'rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700';

export const alertaExito = 'rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700';

// Paneles como los del diseño: "Resumen" y "Filtros" (azul medio)
// y la barra lateral (azul marino)
export const panelAzul = 'rounded-3xl bg-indigo-500 p-5 text-white shadow-md';
export const panelMarino = 'bg-indigo-600 p-5 text-white shadow-md';
export const cuadrito = 'rounded-lg bg-indigo-100 p-3 text-indigo-700';
