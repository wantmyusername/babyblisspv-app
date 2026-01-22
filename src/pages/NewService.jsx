import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../config';
import { Plus, Trash2, Save, User, MapPin, Calendar, Package } from 'lucide-react';

export default function NewService() {
  const navigate = useNavigate();
  const [types, setTypes] = useState([]);
  const [formData, setFormData] = useState({
    cliente: '', propiedad: '', fecha_inicio: '', fecha_fin: '', observaciones: ''
  });
  const [items, setItems] = useState([{ tipo: '', cantidad: 1, importe: 0, moneda: 'MXN' }]);

  useEffect(() => {
    fetch(`${API_URL}/config/tipos`).then(res => res.json()).then(setTypes);
  }, []);

  const handleAddItem = () => {
    setItems([...items, { tipo: types[0]?.nombre_es || '', cantidad: 1, importe: 0, moneda: 'MXN' }]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...formData, servicios: items };
    await fetch(`${API_URL}/servicios`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    navigate('/');
  };

  const updateItem = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;
    setItems(newItems);
  };

  const removeRow = (index) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
  };

  const totals = items.reduce((acc, item) => {
    const subtotal = item.cantidad * item.importe;
    if (item.moneda === 'MXN') acc.mxn += subtotal;
    else acc.usd += subtotal;
    return acc;
  }, { mxn: 0, usd: 0 });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">

        <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Nueva Reserva</h1>
            <p className="mt-2 text-sm text-gray-600">Completa la información para generar una orden de servicio.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* SECCIÓN 1: DATOS GENERALES */}
          <div className="bg-white shadow-sm ring-1 ring-gray-900/5 rounded-xl p-6">
            <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label className="block text-sm font-medium leading-6 text-gray-900">Cliente</label>
                <div className="relative mt-2">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                        <User className="h-5 w-5 text-gray-400" />
                    </div>
                    <input type="text" required className="input-modern pl-10" placeholder="Nombre completo"
                        value={formData.cliente} onChange={e => setFormData({...formData, cliente: e.target.value})}
                    />
                </div>
              </div>

              <div className="sm:col-span-1">
                <label className="block text-sm font-medium leading-6 text-gray-900">Propiedad / Hotel</label>
                <div className="relative mt-2">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                        <MapPin className="h-5 w-5 text-gray-400" />
                    </div>
                    <input type="text" required className="input-modern pl-10" placeholder="Ej. Villa Magna 305"
                        value={formData.propiedad} onChange={e => setFormData({...formData, propiedad: e.target.value})}
                    />
                </div>
              </div>

              <div className="sm:col-span-1">
                <label className="block text-sm font-medium leading-6 text-gray-900">Fecha Entrega</label>
                <input type="date" required className="input-modern"
                    value={formData.fecha_inicio} onChange={e => setFormData({...formData, fecha_inicio: e.target.value})}
                />
              </div>

              <div className="sm:col-span-1">
                <label className="block text-sm font-medium leading-6 text-gray-900">Fecha Recolección</label>
                <input type="date" required className="input-modern"
                    value={formData.fecha_fin} onChange={e => setFormData({...formData, fecha_fin: e.target.value})}
                />
              </div>
            </div>
          </div>

          {/* SECCIÓN 2: PRODUCTOS */}
          <div className="bg-white shadow-sm ring-1 ring-gray-900/5 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-4">
                <h3 className="text-base font-semibold leading-7 text-gray-900 flex items-center gap-2">
                    <Package className="h-5 w-5 text-indigo-600"/> Servicios Contratados
                </h3>
                <button type="button" onClick={handleAddItem} className="text-sm font-semibold text-indigo-600 hover:text-indigo-500 flex items-center gap-1">
                    <Plus className="h-4 w-4"/> Añadir fila
                </button>
            </div>

            <div className="space-y-4">
                {items.map((item, index) => (
                    <div key={index} className="flex flex-col sm:flex-row gap-3 items-start sm:items-center bg-gray-50 p-3 rounded-lg border border-gray-200">
                        <div className="w-full sm:flex-1">
                            <select
                                className="block w-full rounded-md border-0 py-2.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                value={item.tipo} onChange={e => updateItem(index, 'tipo', e.target.value)}
                            >
                                <option value="">Seleccionar producto...</option>
                                {types.map(t => <option key={t.id} value={t.nombre_es}>{t.nombre_es}</option>)}
                            </select>
                        </div>
                        <div className="w-24">
                            <input type="number" min="1" className="input-modern py-2 text-center" placeholder="Cant."
                                value={item.cantidad} onChange={e => updateItem(index, 'cantidad', parseInt(e.target.value))}
                            />
                        </div>
                        <div className="w-32 relative">
                            <span className="absolute left-3 top-2.5 text-gray-500">$</span>
                            <input type="number" className="input-modern py-2 pl-6" placeholder="Precio"
                                value={item.importe} onChange={e => updateItem(index, 'importe', parseFloat(e.target.value))}
                            />
                        </div>
                        <div className="w-28">
                             <select
                                className="block w-full rounded-md border-0 py-2.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                value={item.moneda} onChange={e => updateItem(index, 'moneda', e.target.value)}
                            >
                                <option value="MXN">MXN</option>
                                <option value="USD">USD</option>
                            </select>
                        </div>
                        <button type="button" onClick={() => removeRow(index)} className="p-2 text-gray-400 hover:text-rose-600 transition-colors">
                            <Trash2 className="h-5 w-5" />
                        </button>
                    </div>
                ))}
            </div>

            {/* TOTALES */}
            <div className="mt-6 flex justify-end">
                <div className="bg-gray-900 text-white px-6 py-4 rounded-lg shadow-lg">
                    <div className="flex justify-between gap-8 mb-1">
                        <span className="text-gray-300">Total MXN:</span>
                        <span className="font-bold text-lg">${totals.mxn.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between gap-8">
                        <span className="text-gray-300">Total USD:</span>
                        <span className="font-bold text-lg">${totals.usd.toFixed(2)}</span>
                    </div>
                </div>
            </div>
          </div>

          {/* SECCIÓN 3: NOTAS Y GUARDAR */}
          <div className="bg-white shadow-sm ring-1 ring-gray-900/5 rounded-xl p-6">
            <label className="block text-sm font-medium leading-6 text-gray-900">Observaciones</label>
            <div className="mt-2">
                <textarea rows={3} className="input-modern" placeholder="Detalles de entrega, instrucciones especiales..."
                    value={formData.observaciones} onChange={e => setFormData({...formData, observaciones: e.target.value})}
                />
            </div>
          </div>

          <button type="submit" className="btn w-full bg-indigo-600 text-white hover:bg-indigo-500 text-lg py-4 shadow-xl shadow-indigo-200">
            <Save className="h-6 w-6" /> Guardar Reserva
          </button>
        </form>
      </div>
    </div>
  );
}
