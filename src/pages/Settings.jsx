import { useState, useEffect } from 'react';
import { API_URL } from '../config';
import { Trash2, Plus, Save, PackageSearch } from 'lucide-react';

export default function Settings() {
  const [types, setTypes] = useState([]);
  const [newType, setNewType] = useState({ es: '', en: '' });
  const [loading, setLoading] = useState(true);

  const fetchTypes = () => {
    fetch(`${API_URL}/config/tipos`)
      .then(res => res.json())
      .then(data => { setTypes(data); setLoading(false); });
  };

  useEffect(() => { fetchTypes(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if(!newType.es || !newType.en) return;

    await fetch(`${API_URL}/config/tipos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre_es: newType.es, nombre_en: newType.en })
    });
    setNewType({ es: '', en: '' });
    fetchTypes();
  };

  const handleDelete = async (id, nombre) => {
    if(!confirm(`¿Estás seguro de ELIMINAR "${nombre}" del catálogo?`)) return;

    await fetch(`${API_URL}/config/tipos/${id}`, {
        method: 'DELETE'
    });
    fetchTypes();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

        <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Catálogo de Productos</h1>
            <p className="mt-2 text-sm text-gray-600">Administra los items que aparecen en el menú desplegable al crear una renta.</p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">

            {/* COLUMNA IZQUIERDA: Formulario Agregar */}
            <div className="md:col-span-1">
                <div className="bg-white shadow-sm ring-1 ring-gray-900/5 rounded-xl p-6 sticky top-24">
                    <h3 className="text-lg font-semibold leading-6 text-gray-900 mb-4 flex items-center gap-2">
                        <Plus className="h-5 w-5 text-indigo-600"/> Agregar Nuevo
                    </h3>
                    <form onSubmit={handleAdd} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium leading-6 text-gray-900">Nombre Español</label>
                            <input type="text" className="input-modern" placeholder="Ej. Cuna de Viaje"
                                value={newType.es} onChange={e => setNewType({...newType, es: e.target.value})} required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium leading-6 text-gray-900">Nombre Inglés</label>
                            <input type="text" className="input-modern" placeholder="Ej. Travel Crib"
                                value={newType.en} onChange={e => setNewType({...newType, en: e.target.value})} required
                            />
                            <p className="text-xs text-gray-500 mt-1">Este nombre saldrá al imprimir en inglés.</p>
                        </div>
                        <button type="submit" className="w-full btn bg-indigo-600 text-white hover:bg-indigo-500 shadow-md">
                            <Save className="h-4 w-4" /> Guardar Producto
                        </button>
                    </form>
                </div>
            </div>

            {/* COLUMNA DERECHA: Lista de Productos */}
            <div className="md:col-span-2">
                <div className="bg-white shadow-sm ring-1 ring-gray-900/5 rounded-xl overflow-hidden">
                    <div className="border-b border-gray-200 bg-gray-50 px-4 py-4 sm:px-6 flex justify-between items-center">
                        <h3 className="text-base font-semibold leading-6 text-gray-900 flex items-center gap-2">
                            <PackageSearch className="h-5 w-5 text-gray-500"/> Inventario Actual ({types.length})
                        </h3>
                    </div>

                    {loading ? (
                        <div className="p-8 text-center text-gray-500">Cargando...</div>
                    ) : (
                        <ul role="list" className="divide-y divide-gray-100">
                            {types.map((t) => (
                                <li key={t.id} className="flex items-center justify-between gap-x-6 py-4 px-6 hover:bg-gray-50 transition-colors">
                                    <div className="min-w-0">
                                        <p className="text-sm font-semibold leading-6 text-gray-900">{t.nombre_es}</p>
                                        <p className="mt-1 truncate text-xs leading-5 text-gray-500 italic">{t.nombre_en}</p>
                                    </div>
                                    <div className="flex flex-none items-center gap-x-4">
                                        <button
                                            onClick={() => handleDelete(t.id, t.nombre_es)}
                                            className="rounded-md bg-white px-2.5 py-1.5 text-sm font-semibold text-rose-600 shadow-sm ring-1 ring-inset ring-rose-300 hover:bg-rose-50"
                                            title="Eliminar del catálogo"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </li>
                            ))}
                            {types.length === 0 && (
                                <li className="py-8 text-center text-sm text-gray-500">No hay productos registrados.</li>
                            )}
                        </ul>
                    )}
                </div>
            </div>

        </div>
      </div>
    </div>
  );
}
