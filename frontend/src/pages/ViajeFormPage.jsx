import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { listarVehiculos } from '../services/vehiculos.service';
import { actualizarViaje, crearViaje, obtenerViaje } from '../services/viajes.service';
import BarraLateral from '../components/BarraLateral';
import { alertaError, botonPrincipal, campo, etiqueta, tarjeta } from '../components/ui';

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

    if (new Date(`${form.fecha}T${form.horaSalida}:00`) <= new Date()) {
      setError('La fecha y hora de salida ya pasaron; elige una fecha futura.');
      return;
    }
    if (!Number.isInteger(lugares) || lugares < 1) {
      setError('Los lugares disponibles deben ser al menos 1.');
      return;
    }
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

  // Campo con etiqueta (función normal para que el input no pierda el foco)
  function campoForm(nombre, texto, props = {}) {
    return (
      <label className="block">
        <span className={etiqueta}>{texto}</span>
        <input name={nombre} value={form[nombre]} onChange={handleChange} className={campo} required {...props} />
      </label>
    );
  }

  return (
    <section className="mx-auto grid max-w-5xl gap-6 px-4 py-8 md:px-8 lg:grid-cols-[230px_1fr]">
      <BarraLateral className="order-2 hidden lg:order-1 lg:block" />

      <div className="order-1 lg:order-2">
        <h1 className="text-3xl">{esEdicion ? 'Editar viaje' : 'Publicar nuevo viaje'}</h1>
        <p className="mt-1 font-texto text-sm text-slate-600">Llena los datos de tu ruta para que otros estudiantes puedan apartar un lugar.</p>

        <div className={`${tarjeta} mt-4`}>
          {error && <p className={`${alertaError} mb-4`}>{error}</p>}

          {vehiculos.length === 0 ? (
            <p className="font-texto text-slate-700">
              Necesitas registrar al menos un vehículo antes de publicar un viaje.{' '}
              <Link to="/vehiculos" className="font-bold">Ir a Mis vehículos</Link>
            </p>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
              {campoForm('origen', 'Origen', { placeholder: 'Origen (ej. Edificio D)' })}
              {campoForm('destino', 'Destino', { placeholder: 'Destino (ej. Centro San Francisco)' })}
              {campoForm('fecha', 'Fecha', { type: 'date', min: new Date().toLocaleDateString('en-CA') })}
              {campoForm('horaSalida', 'Hora de salida', { type: 'time' })}
              {campoForm('precio', 'Precio ($)', { type: 'number', min: '0', placeholder: 'Precio ($)' })}
              {campoForm('lugaresDisponibles', 'Lugares disponibles', { type: 'number', min: '1', max: '8', placeholder: 'Lugares disponibles' })}

              <label className="block sm:col-span-2">
                <span className={etiqueta}>Vehículo</span>
                <select name="vehiculo" value={form.vehiculo} onChange={handleChange} className={campo} required>
                  <option value="">Selecciona un vehículo</option>
                  {vehiculos.map((v) => (
                    <option key={v.id} value={v.id}>{v.etiqueta}</option>
                  ))}
                </select>
              </label>

              <div className="sm:col-span-2">
                <button type="submit" disabled={enviando} className={botonPrincipal}>
                  {enviando ? 'Guardando...' : esEdicion ? 'Guardar cambios' : 'Publicar viaje'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
