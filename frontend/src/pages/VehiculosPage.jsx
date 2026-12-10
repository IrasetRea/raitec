import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  actualizarVehiculo,
  crearVehiculo,
  eliminarVehiculo,
  listarVehiculos,
} from '../services/vehiculos.service';
import { Cargando, MensajeError, SinResultados } from '../components/EstadoVista';
import { botonPeligro, botonPrincipal, botonSecundario, campo, etiqueta, tarjeta } from '../components/ui';

const inicial = { marca: '', modelo: '', color: '', placas: '', numeroAsientos: '4' };

export default function VehiculosPage() {
  const { usuario } = useAuth();
  const usuarioId = usuario?._id || usuario?.id;

  const [vehiculos, setVehiculos] = useState([]);
  const [form, setForm] = useState(inicial);
  const [editId, setEditId] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  // "recarga" cambia cada vez que guardamos o eliminamos un vehículo,
  // así el useEffect vuelve a pedir la lista al backend
  const [recarga, setRecarga] = useState(0);

  useEffect(() => {
    if (!usuarioId) return;
    let activo = true;
    async function cargar() {
      try {
        const data = await listarVehiculos(usuarioId);
        if (activo) {
          setVehiculos(data);
          setError('');
        }
      } catch (err) {
        if (activo) setError(err.message || 'Error al cargar vehículos');
      } finally {
        if (activo) setCargando(false);
      }
    }
    cargar();
    return () => { activo = false; };
  }, [usuarioId, recarga]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!form.marca.trim() || !form.modelo.trim() || !form.color.trim() || !form.placas.trim()) {
      setError('Marca, modelo, color y placas son obligatorios.');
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
      setRecarga((n) => n + 1);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleEliminar(id) {
    if (!window.confirm('¿Seguro que deseas eliminar este vehículo?')) return;
    setError('');
    try {
      await eliminarVehiculo(id);
      setRecarga((n) => n + 1);
    } catch (err) {
      setError(err.message);
    }
  }

  // Un campo del formulario con su etiqueta
  // (es una función normal, no un componente, para que el input no pierda el foco)
  function campoForm(nombre, texto, props = {}) {
    return (
      <label className="block">
        <span className={etiqueta}>{texto}</span>
        <input
          {...props}
          placeholder={props.placeholder || texto}
          value={form[nombre]}
          onChange={(e) => setForm({ ...form, [nombre]: e.target.value })}
          className={campo}
          required
        />
      </label>
    );
  }

  return (
    <section className="mx-auto grid max-w-6xl gap-6 px-4 py-8 md:px-8 lg:grid-cols-[340px_1fr]">
      <div>
        <h1 className="text-3xl">Mis vehículos</h1>
        <p className="mt-1 font-texto text-sm text-slate-600">Registra el carro con el que vas a dar raite.</p>

        <form onSubmit={handleSubmit} className={`${tarjeta} mt-4 space-y-3`}>
          <h2>{editId ? 'Editar vehículo' : 'Nuevo vehículo'}</h2>
          {campoForm('marca', 'Marca', { placeholder: 'Marca (ej. Nissan)' })}
          {campoForm('modelo', 'Modelo', { placeholder: 'Modelo (ej. Versa)' })}
          <div className="grid grid-cols-2 gap-3">
            {campoForm('color', 'Color')}
            {campoForm('placas', 'Placas')}
          </div>
          {campoForm('numeroAsientos', 'Asientos', { type: 'number', min: '1', max: '8' })}
          <div className="flex gap-2 pt-1">
            <button type="submit" className={botonPrincipal}>
              {editId ? 'Actualizar vehículo' : 'Registrar vehículo'}
            </button>
            {editId && (
              <button
                type="button"
                className={botonSecundario}
                onClick={() => {
                  setEditId(null);
                  setForm(inicial);
                }}
              >
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="lg:pt-14">
        <MensajeError error={error} />
        {cargando && <Cargando mensaje="Cargando vehículos..." />}
        {!cargando && vehiculos.length === 0 && (
          <SinResultados titulo="Aún no tienes vehículos" descripcion="Registra uno para poder publicar viajes." />
        )}

        <ul className="grid gap-4 sm:grid-cols-2">
          {vehiculos.map((v) => (
            <li key={v.id} className="rounded-3xl bg-indigo-500 p-5 text-white shadow-md">
              <p className="text-xl font-bold">{v.marca} {v.modelo}</p>
              <div className="mt-3 grid grid-cols-3 gap-2 text-indigo-700">
                <div className="rounded-lg bg-indigo-100 p-2">
                  <p className="font-texto text-xs">Color</p>
                  <p className="font-bold">{v.color}</p>
                </div>
                <div className="rounded-lg bg-indigo-100 p-2">
                  <p className="font-texto text-xs">Placas</p>
                  <p className="font-bold">{v.placas}</p>
                </div>
                <div className="rounded-lg bg-indigo-100 p-2">
                  <p className="font-texto text-xs">Asientos</p>
                  <p className="font-bold">{v.numeroAsientos}</p>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  className="rounded-md border border-indigo-800 bg-indigo-600 px-4 py-1.5 text-sm font-bold text-white hover:bg-indigo-700"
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
                <button type="button" className={botonPeligro} onClick={() => handleEliminar(v.id)}>
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
