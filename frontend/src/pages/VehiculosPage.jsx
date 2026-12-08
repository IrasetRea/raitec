import { useEffect, useState } from 'react';
import {
  actualizarVehiculo,
  crearVehiculo,
  eliminarVehiculo,
  listarVehiculos,
} from '../services/vehiculos.service';

const inicial = { marca: '', modelo: '', color: '', placas: '', numeroAsientos: '4' };

export default function VehiculosPage() {
  const [vehiculos, setVehiculos] = useState([]);
  const [form, setForm] = useState(inicial);
  const [editId, setEditId] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  async function cargar() {
    setCargando(true);
    setError('');
    try {
      const data = await listarVehiculos();
      setVehiculos(data);
    } catch (err) {
      setError(err.message || 'Error al cargar vehículos');
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargar();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!form.marca.trim() || !form.modelo.trim() || !form.placas.trim()) {
      setError('Marca, modelo y placas son obligatorios.');
      return;
    }

    try {
      const payload = { ...form, numeroAsientos: Number(form.numeroAsientos) };
      if (editId) {
        await actualizarVehiculo(editId, payload);
      } else {
        await crearVehiculo(payload);
      }
      setForm(inicial);
      setEditId(null);
      await cargar();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleEliminar(id) {
    if (!window.confirm('¿Seguro que deseas eliminar este vehículo?')) return;
    setError('');
    try {
      await eliminarVehiculo(id);
      await cargar();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section style={{ padding: '1.5rem', maxWidth: '800px', margin: '0 auto' }}>
      <h2>Mis vehículos</h2>
      {error && <p style={{ color: 'crimson' }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.5rem', maxWidth: '400px', marginBottom: '1.5rem' }}>
        <input placeholder="Marca (ej. Nissan)" value={form.marca} onChange={(e) => setForm({ ...form, marca: e.target.value })} required />
        <input placeholder="Modelo (ej. Versa)" value={form.modelo} onChange={(e) => setForm({ ...form, modelo: e.target.value })} required />
        <input placeholder="Color" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} required />
        <input placeholder="Placas" value={form.placas} onChange={(e) => setForm({ ...form, placas: e.target.value })} required />
        <input type="number" min="1" max="8" placeholder="Asientos" value={form.numeroAsientos} onChange={(e) => setForm({ ...form, numeroAsientos: e.target.value })} required />
        <button type="submit">{editId ? 'Actualizar vehículo' : 'Registrar vehículo'}</button>
      </form>

      {cargando && <p>Cargando vehículos...</p>}
      {!cargando && vehiculos.length === 0 && <p>No hay vehículos registrados.</p>}

      <ul style={{ display: 'grid', gap: '0.75rem', listStyle: 'none', padding: 0 }}>
        {vehiculos.map((v) => (
          <li key={v.id} style={{ border: '1px solid #ccc', padding: '0.75rem', borderRadius: '8px' }}>
            <strong>{v.etiqueta}</strong> — {v.numeroAsientos} asientos
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
              <button
                type="button"
                onClick={() => {
                  setEditId(v.id);
                  setForm({
                    marca: v.marca,
                    modelo: v.modelo,
                    color: v.color,
                    placas: v.placas,
                    numeroAsientos: String(v.numeroAsientos),
                  });
                }}
              >
                Editar
              </button>
              <button type="button" onClick={() => handleEliminar(v.id)}>Eliminar</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}