import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { API_URL } from '../config';
import Calendar from '../components/Calendar';
import { Calendar as CalIcon, List, Printer, Trash2, Plus, Pencil } from 'lucide-react'; // <--- Importamos Pencil

export default function Dashboard() {
  const [servicios, setServicios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('calendar');

  const fetchServicios = async () => {
    try {
      const res = await fetch(`${API_URL}/servicios`);
      const data = await res.json();
      setServicios(data);
    } catch (error) { console.error(error); } finally { setLoading(false); }
  };

  const deleteServicio = async (id) => {
    if(!confirm('¿Eliminar servicio?')) return;
    await fetch(`${API_URL}/servicios/${id}`, { method: 'DELETE' });
    fetchServicios();
  };

  useEffect(() => { fetchServicios(); }, []);

  if (loading) return <div className="flex h-screen items-center justify-center text-gray-500">Cargando datos...</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="md:flex md:items-center md:justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Panel de Rentas</h2>
            <p className="text-gray-500 mt-1">Gestiona tus reservas y calendario</p>
          </div>
          <div className="mt-4 flex md:ml-4 md:mt-0">
            <Link to="/nuevo" className="btn bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-200 px-6 py-3 text-base">
              <Plus className="-ml-0.5 mr-1.5 h-6 w-6" />
              Nueva Renta
            </Link>
          </div>
        </div>

        {/* Toggle View */}
        <div className="flex justify-center mb-8">
          <div className="bg-white p-1.5 rounded-xl inline-flex shadow-sm border border-gray-200">
            <button
              onClick={() => setViewMode('calendar')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-bold transition-all ${
                viewMode === 'calendar' ? 'bg-indigo-50 text-indigo-700 shadow-sm ring-1 ring-indigo-200' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <CalIcon className="h-5 w-5" /> Calendario
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-bold transition-all ${
                viewMode === 'list' ? 'bg-indigo-50 text-indigo-700 shadow-sm ring-1 ring-indigo-200' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <List className="h-5 w-5" /> Lista
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="bg-white rounded-2xl shadow-sm ring-1 ring-gray-900/5 overflow-hidden">

          {viewMode === 'calendar' && (
            <div className="p-6">
              <Calendar bookings={servicios} />
            </div>
          )}

          {viewMode === 'list' && (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="py-4 pl-6 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">ID</th>
                    <th className="px-3 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Cliente</th>
                    <th className="px-3 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Propiedad</th>
                    <th className="px-3 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Vigencia</th>
                    <th className="py-4 pr-6 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {servicios.map((s) => (
                    <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                      <td className="whitespace-nowrap py-4 pl-6 text-sm font-bold text-gray-900">#{s.id}</td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-700 font-medium">{s.cliente}</td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{s.propiedad}</td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm">
                        <div className="flex flex-col gap-1">
                          <span className="inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">Del: {s.fecha_inicio}</span>
                          <span className="inline-flex items-center rounded-md bg-red-50 px-2 py-1 text-xs font-medium text-red-700 ring-1 ring-inset ring-red-600/20">Al: {s.fecha_fin}</span>
                        </div>
                      </td>
                      <td className="whitespace-nowrap py-4 pr-6 text-center">
                        <div className="flex justify-center gap-2">
                            {/* BOTÓN VER (Azul) */}
                            <Link to={`/print/${s.id}`} className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors" title="Imprimir/Ver">
                                <Printer className="h-5 w-5" />
                            </Link>

                            {/* BOTÓN EDITAR (Naranja) - NUEVO */}
                            <Link to={`/editar/${s.id}`} className="p-2 bg-amber-50 text-amber-600 rounded-lg hover:bg-amber-100 transition-colors" title="Editar">
                                <Pencil className="h-5 w-5" />
                            </Link>

                            {/* BOTÓN ELIMINAR (Rojo) */}
                            <button onClick={() => deleteServicio(s.id)} className="p-2 bg-rose-50 text-rose-600 rounded-lg hover:bg-rose-100 transition-colors" title="Eliminar">
                                <Trash2 className="h-5 w-5" />
                            </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
