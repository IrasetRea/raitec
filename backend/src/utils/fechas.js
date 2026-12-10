// Funciones para comparar la fecha y hora de salida de un viaje con la hora actual.
// "fecha" se guarda como el día del viaje y "horaSalida" como texto HH:MM (hora local).

// Día del viaje en formato YYYY-MM-DD
function diaDelViaje(fecha) {
  return new Date(fecha).toISOString().slice(0, 10);
}

// Día de hoy en formato YYYY-MM-DD (hora local de la computadora)
function hoyLocal() {
  const ahora = new Date();
  const mes = String(ahora.getMonth() + 1).padStart(2, '0');
  const dia = String(ahora.getDate()).padStart(2, '0');
  return `${ahora.getFullYear()}-${mes}-${dia}`;
}

// Fecha y hora exacta de salida del viaje
function momentoDeSalida(fecha, horaSalida) {
  return new Date(`${diaDelViaje(fecha)}T${horaSalida}:00`);
}

// true si la salida del viaje ya pasó
function salidaYaPaso(fecha, horaSalida) {
  return momentoDeSalida(fecha, horaSalida) <= new Date();
}

module.exports = { diaDelViaje, hoyLocal, salidaYaPaso };
