export default function BotonWhatsApp({ telefono, nombre, origen, destino, fecha }) {
  if (!telefono) return null;

  const numeroLimpio = String(telefono).replace(/\D/g, '');
  const telefonoMx = numeroLimpio.startsWith('52') ? numeroLimpio : `52${numeroLimpio}`;
  const fechaTexto = fecha
    ? new Date(fecha).toLocaleDateString('es-MX', { timeZone: 'UTC' })
    : '';
  const texto = encodeURIComponent(
    `Hola ${nombre || ''}, te contacto desde RaiTEC por el viaje ${origen} → ${destino} (${fechaTexto}).`
  );

  return (
    <a
      href={`https://wa.me/${telefonoMx}?text=${texto}`}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-700 transition"
    >
      WhatsApp
    </a>
  );
}