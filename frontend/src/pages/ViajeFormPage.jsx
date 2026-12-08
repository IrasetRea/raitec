import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { listarVehiculos } from '../services/vehiculos.service';
import { actualizarViaje, crearViaje, obtenerViaje } from '../services/viajes.service';

export default function ViajeFormPage() {
  const { id } = useParams();
  const esEdicion = Boolean(id);
  const navigate = useNavigate();

  const [vehiculos, setVehiculos] = useState([]);
  const [form, setForm] = useState({
    origen: '',
    destino: '',
    fecha: '',
    horaSalida: '',
    precio: '',
    lugaresDisponibles: '',
    vehiculo: '',
  });
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    async function cargar() {
      try {
        const lista = await listarVehiculos();
        setVehiculos(lista);
        if (esEdicion) {
          const v = await obtenerViaje(id);
          setForm({
            origen: v.origen,
            destino: v.destino,
            fecha: v.fecha,
            horaSalida: v.horaSalida,
            precio: String(v.precio),
            lugaresDisponibles: String(v.lugaresDisponibles),
            vehiculo: v.vehiculoId || '',
          });
        }
      } catch (err) {
        setError(err.message || 'Error al cargar datos');
      }
    }
    cargar();
  }, [id, esEdicion]);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!form.origen.trim() || !form.destino.trim() || !form.fecha || !form.horaSalida || !form.vehiculo) {
      setError('Completa todos los campos obligatorios.');
      return;
    }

    setEnviando(true);
    try {
      const payload = {
        ...form,
        precio: Number(form.precio),
        lugaresDisponibles: Number(form.lugaresDisponibles),
      };
      if (esEdicion) {
        await actualizarViaje(id, payload);
      } else {
        await crearViaje(payload);
      }
      navigate('/viajes');
    } catch (err) {
      setError(err.message || 'No se pudo guardar el viaje');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <section style={{ padding: '1.5rem', maxWidth: '500px', margin: '0 auto' }}>
      <h2>{esEdicion ? 'Editar viaje' : 'Publicar nuevo viaje'}</h2>
      {error && <p style={{ color: 'crimson' }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.75rem' }}>
        <input name="origen" placeholder="Origen (ej. Edificio D)" value={form.origen} onChange={handleChange} required />
        <input name="destino" placeholder="Destino (ej. Centro San Francisco)" value={form.destino} onChange={handleChange} required />
        <input type="date" name="fecha" value={form.fecha} onChange={handleChange} required />
        <input type="time" name="horaSalida" value={form.horaSalida} onChange={handleChange} required />
        <input type="number" name="precio" placeholder="Precio ($)" min="0" value={form.precio} onChange={handleChange} required />
        <input type="number" name="lugaresDisponibles" placeholder="Lugares disponibles" min="1" max="8" value={form.lugaresDisponibles} onChange={handleChange} required />

        <select name="vehiculo" value={form.vehiculo} onChange={handleChange} required>
          <option value="">Selecciona un vehículo</option>
          {vehiculos.map((v) => (
            <option key={v.id} value={v.id}>{v.etiqueta}</option>
          ))}
        </select>

        <button type="submit" disabled={enviando}>
          {enviando ? 'Guardando...' : esEdicion ? 'Guardar cambios' : 'Publicar viaje'}
        </button>
      </form>
    </section>
  );
}