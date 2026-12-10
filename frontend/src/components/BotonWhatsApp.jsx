export default function BotonWhatsApp({ telefono }) {
  if (!telefono) return null;

  const numeroLimpio = String(telefono).replace(/\D/g, '');
  const telefonoMx = numeroLimpio.startsWith('52') ? numeroLimpio : `52${numeroLimpio}`;

  return (
    <a
      href={`https://wa.me/${telefonoMx}`}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-700 transition"
    >
      WhatsApp
    </a>
  );
}