export function adaptarVehiculo(v) {
  if (!v) return null;
  return {
    id: v._id,
    marca: v.marca,
    modelo: v.modelo,
    color: v.color,
    placas: v.placas,
    numeroAsientos: v.numeroAsientos,
    etiqueta: `${v.marca} ${v.modelo} (${v.color}) - ${v.placas}`,
    propietarioId: v.propietario?._id || v.propietario,
    propietarioNombre: v.propietario?.nombre || 'Conductor',
  };
}