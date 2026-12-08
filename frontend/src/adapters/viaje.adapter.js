export function adaptarViaje(v) {
  if (!v) return null;
  const fechaObj = v.fecha ? new Date(v.fecha) : null;
  const fechaInput = fechaObj && !Number.isNaN(fechaObj.getTime())
    ? fechaObj.toISOString().split('T')[0]
    : '';

  return {
    id: v._id,
    origen: v.origen,
    destino: v.destino,
    fecha: fechaInput,
    fechaLegible: fechaObj ? fechaObj.toLocaleDateString('es-MX', { timeZone: 'UTC' }) : '',
    horaSalida: v.horaSalida,
    precio: v.precio,
    lugaresDisponibles: v.lugaresDisponibles,
    estado: v.estado,
    conductorId: v.conductor?._id || v.conductor,
    conductorNombre: v.conductor?.nombre || 'Conductor',
    conductorTelefono: v.conductor?.telefono || '',
    conductorCalificacion: v.conductor?.calificacionPromedio ?? 0,
    vehiculoId: v.vehiculo?._id || v.vehiculo,
    vehiculoEtiqueta: v.vehiculo?.marca
      ? `${v.vehiculo.marca} ${v.vehiculo.modelo} (${v.vehiculo.color}) - ${v.vehiculo.placas}`
      : 'Vehículo asignado',
  };
}