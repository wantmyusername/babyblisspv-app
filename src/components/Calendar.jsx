import { useState, useMemo } from 'react';
import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, format, isSameMonth, isWithinInterval, parseISO, addMonths } from 'date-fns';
import { es } from 'date-fns/locale';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Generador de colores pastel suaves
const stringToColor = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) hash = str.charCodeAt(i) + ((hash << 5) - hash);

  // Usamos HSL para asegurar colores pastel agradables
  const hue = Math.abs(hash % 360);
  return {
    bg: `hsla(${hue}, 70%, 90%, 1)`, // Fondo muy claro
    border: `hsla(${hue}, 70%, 40%, 0.5)`, // Borde medio
    text: `hsla(${hue}, 80%, 30%, 1)` // Texto oscuro
  };
};

export default function Calendar({ bookings }) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(currentDate));
    const end = endOfWeek(endOfMonth(currentDate));
    return eachDayOfInterval({ start, end });
  }, [currentDate]);

  return (
    <div className="flex flex-col h-full">
      {/* Header del Calendario */}
      <div className="flex items-center justify-between mb-6 px-2">
        <h3 className="text-xl font-bold text-gray-800 capitalize flex items-center gap-2">
          {format(currentDate, 'MMMM yyyy', { locale: es })}
        </h3>
        <div className="flex gap-2">
          <button onClick={() => setCurrentDate(addMonths(currentDate, -1))} className="p-2 rounded-full hover:bg-gray-100 border border-gray-200 text-gray-600 transition-colors">
            <ChevronLeft size={20} />
          </button>
          <button onClick={() => setCurrentDate(addMonths(currentDate, 1))} className="p-2 rounded-full hover:bg-gray-100 border border-gray-200 text-gray-600 transition-colors">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Grid del Calendario */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex-grow">
        {/* Días semana */}
        <div className="grid grid-cols-7 border-b border-gray-100 bg-gray-50">
          {['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'].map(d => (
            <div key={d} className="py-3 text-center text-xs font-bold text-gray-400 uppercase tracking-wider">
              {d}
            </div>
          ))}
        </div>

        {/* Celdas */}
        <div className="grid grid-cols-7 auto-rows-fr bg-gray-100 gap-px">
          {days.map(day => {
            const dayBookings = bookings.filter(b => {
              if (!b.fecha_inicio || !b.fecha_fin) return false;
              // Ajuste de zona horaria simple
              return isWithinInterval(day, { start: parseISO(b.fecha_inicio), end: parseISO(b.fecha_fin) });
            });
            const isCurrent = isSameMonth(day, currentDate);

            return (
              <div key={day.toString()} className={`min-h-[100px] p-2 transition-colors hover:bg-white relative ${isCurrent ? 'bg-white' : 'bg-gray-50/50'}`}>
                <div className={`text-right text-sm font-medium mb-1 ${isCurrent ? 'text-gray-700' : 'text-gray-300'}`}>
                  {format(day, 'd')}
                </div>

                <div className="flex flex-col gap-1.5">
                  {dayBookings.map(b => {
                    const colors = stringToColor(b.id + (b.cliente || ''));
                    return (
                      <div key={b.id} className="text-[11px] px-2 py-1 rounded-md border-l-4 truncate font-medium cursor-help shadow-sm hover:opacity-80 transition-opacity"
                        style={{ backgroundColor: colors.bg, borderColor: colors.border, color: colors.text }}
                        title={`${b.cliente} - ${b.propiedad}`}>
                        {b.cliente}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
