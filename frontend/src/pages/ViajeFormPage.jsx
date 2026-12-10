import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { listarVehiculos } from '../services/vehiculos.service';
import { actualizarViaje, crearViaje, obtenerViaje } from '../services/viajes.service';

export default function ViajeFormPage() {
  const { id } = useParams();
  const esEdicion = Boolean(id);
  const navigate = useNavigate();
  const { usuario } = useAuth();
  const usuarioId = usuario?._id || usuario?.id;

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
    if (!usuarioId) return;
    async function cargar() {
      try {
        const lista = await listarVehiculos(usuarioId);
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
  }, [id, esEdicion, usuarioId]);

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

    const precio = Number(form.precio);
    const lugares = Number(form.lugaresDisponibles);
    const vehiculoSel = vehiculos.find((v) => v.id === form.vehiculo);

    if (precio < 0) {
      setError('El precio no puede ser negativo.');
      return;
    }
    if (vehiculoSel && lugares > vehiculoSel.numeroAsientos) {
      setError(`Los lugares no pueden superar los ${vehiculoSel.numeroAsientos} asientos del vehículo.`);
      return;
    }

    setEnviando(true);
    try {
      const payload = { ...form, precio, lugaresDisponibles: lugares };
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

      {vehiculos.length === 0 ? (
        <p>
          Necesitas registrar al menos un vehículo antes de publicar un viaje.{' '}
          <Link to="/vehiculos">Ir a Mis vehículos</Link>
        </p>
      ) : (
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
      )}
    </section>
  );
}