import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { API_URL } from '../config';
import { Plus, Trash2, Save, User, MapPin, Package, ArrowLeft } from 'lucide-react';

export default function EditService() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [types, setTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [formData, setFormData] = useState({
    cliente: '', propiedad: '', fecha_inicio: '', fecha_fin: '', observaciones: ''
  });
  const [items, setItems] = useState([]);

  // Cargar Tipos y Datos del Servicio
  useEffect(() => {
    Promise.all([
        fetch(`${API_URL}/config/tipos`).then(res => res.json()),
        fetch(`${API_URL}/servicios/${id}`).then(res => res.json())
    ]).then(([typesData, serviceData]) => {
        setTypes(typesData);
        setFormData({
            cliente: serviceData.cliente,
            propiedad: serviceData.propiedad,
            fecha_inicio: serviceData.fecha_inicio,
            fecha_fin: serviceData.fecha_fin,
            observaciones: serviceData.observaciones
        });
        setItems(serviceData.servicios || []);
        setLoading(false);
    }).catch(err => console.error(err));
  }, [id]);

const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...formData, servicios: items };

    // CAMBIO IMPORTANTE AQUÍ: method debe ser 'PUT' para coincidir con tu PHP
    await fetch(`${API_URL}/servicios/${id}`, {
      method: 'PUT',  // <--- CAMBIAR DE 'POST' A 'PUT'
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    navigate('/');
  };

  // Funciones auxiliares (igual que NewService)
  const handleAddItem = () => setItems([...items, { tipo: types[0]?.nombre_es || '', cantidad: 1, importe: 0, moneda: 'MXN' }]);
  const updateItem = (index, field, value) => { const n = [...items]; n[index][field] = value; setItems(n); };
  const removeRow = (index) => setItems(items.filter((_, i) => i !== index));
  const totals = items.reduce((acc, item) => {
    const sub = item.cantidad * item.importe;
    if (item.moneda === 'MXN') acc.mxn += sub; else acc.usd += sub;
    return acc;
  }, { mxn: 0, usd: 0 });

  if (loading) return <div className="p-10 text-center">Cargando datos...</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Botón Volver */}
        <button onClick={() => navigate('/')} className="flex items-center text-gray-500 hover:text-indigo-600 mb-4 font-medium transition-colors">
            <ArrowLeft className="h-5 w-5 mr-1"/> Volver al Tablero
        </button>

        <div className="mb-8 flex justify-between items-center">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Editar Reserva #{id}</h1>
                <p className="mt-2 text-sm text-gray-600">Modifica los detalles de la renta.</p>
            </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* SECCIÓN 1: DATOS GENERALES */}
          <div className="bg-white shadow-sm ring-1 ring-gray-900/5 rounded-xl p-6">
            <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label className="block text-sm font-medium leading-6 text-gray-900">Cliente</label>
                <div className="relative mt-2">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3"><User className="h-5 w-5 text-gray-400" /></div>
                    <input type="text" required className="input-modern pl-10" value={formData.cliente} onChange={e => setFormData({...formData, cliente: e.target.value})} />
                </div>
              </div>
              <div className="sm:col-span-1">
                <label className="block text-sm font-medium leading-6 text-gray-900">Propiedad</label>
                <div className="relative mt-2">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3"><MapPin className="h-5 w-5 text-gray-400" /></div>
                    <input type="text" required className="input-modern pl-10" value={formData.propiedad} onChange={e => setFormData({...formData, propiedad: e.target.value})} />
                </div>
              </div>
              <div className="sm:col-span-1">
                <label className="block text-sm font-medium leading-6 text-gray-900">Fecha Entrega</label>
                <input type="date" required className="input-modern" value={formData.fecha_inicio} onChange={e => setFormData({...formData, fecha_inicio: e.target.value})} />
              </div>
              <div className="sm:col-span-1">
                <label className="block text-sm font-medium leading-6 text-gray-900">Fecha Recolección</label>
                <input type="date" required className="input-modern" value={formData.fecha_fin} onChange={e => setFormData({...formData, fecha_fin: e.target.value})} />
              </div>
            </div>
          </div>

          {/* SECCIÓN 2: PRODUCTOS */}
          <div className="bg-white shadow-sm ring-1 ring-gray-900/5 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-4">
                <h3 className="text-base font-semibold leading-7 text-gray-900 flex items-center gap-2"><Package className="h-5 w-5 text-amber-500"/> Servicios</h3>
                <button type="button" onClick={handleAddItem} className="text-sm font-semibold text-indigo-600 hover:text-indigo-500 flex items-center gap-1"><Plus className="h-4 w-4"/> Añadir fila</button>
            </div>
            <div className="space-y-4">
                {items.map((item, index) => (
                    <div key={index} className="flex flex-col sm:flex-row gap-3 items-start sm:items-center bg-gray-50 p-3 rounded-lg border border-gray-200">
                        <div className="w-full sm:flex-1">
                            <select className="block w-full rounded-md border-0 py-2.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" value={item.tipo} onChange={e => updateItem(index, 'tipo', e.target.value)}>
                                {types.map(t => <option key={t.id} value={t.nombre_es}>{t.nombre_es}</option>)}
                            </select>
                        </div>
                        <div className="w-24"><input type="number" min="1" className="input-modern py-2 text-center" value={item.cantidad} onChange={e => updateItem(index, 'cantidad', parseInt(e.target.value))} /></div>
                        <div className="w-32 relative"><span className="absolute left-3 top-2.5 text-gray-500">$</span><input type="number" className="input-modern py-2 pl-6" value={item.importe} onChange={e => updateItem(index, 'importe', parseFloat(e.target.value))} /></div>
                        <div className="w-28">
                             <select className="block w-full rounded-md border-0 py-2.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" value={item.moneda} onChange={e => updateItem(index, 'moneda', e.target.value)}>
                                <option value="MXN">MXN</option><option value="USD">USD</option>
                            </select>
                        </div>
                        <button type="button" onClick={() => removeRow(index)} className="p-2 text-gray-400 hover:text-rose-600"><Trash2 className="h-5 w-5" /></button>
                    </div>
                ))}
            </div>
            <div className="mt-6 flex justify-end">
                <div className="bg-gray-900 text-white px-6 py-4 rounded-lg shadow-lg">
                    <div className="flex justify-between gap-8 mb-1"><span className="text-gray-300">Total MXN:</span><span className="font-bold text-lg">${totals.mxn.toFixed(2)}</span></div>
                    <div className="flex justify-between gap-8"><span className="text-gray-300">Total USD:</span><span className="font-bold text-lg">${totals.usd.toFixed(2)}</span></div>
                </div>
            </div>
          </div>

          <button type="submit" className="btn w-full bg-amber-500 text-white hover:bg-amber-600 text-lg py-4 shadow-xl shadow-amber-200">
            <Save className="h-6 w-6" /> Guardar Cambios
          </button>
        </form>
      </div>
    </div>
  );
}
