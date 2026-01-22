import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, Settings, LogOut } from 'lucide-react'; // Importa LogOut
import { useAuth } from '../context/AuthContext'; // Importa el hook

export default function Navbar() {
  const location = useLocation();
  const { logout, user } = useAuth(); // Obtenemos la función logout y el usuario

  const NavItem = ({ to, icon: Icon, label }) => {
    // ... (tu código NavItem sigue igual) ...
    const isActive = location.pathname === to;
    return (
      <Link to={to} className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all border ${isActive ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-gray-300'}`}>
        <Icon className={`h-5 w-5 ${isActive ? 'text-white' : 'text-gray-500'}`} />
        {label}
      </Link>
    );
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">

          <div className="flex-shrink-0 flex items-center gap-4">
             <Link to="/">
                <img className="h-12 w-auto object-contain" src="https://babyblisspv.com/wp-content/uploads/2025/07/Baby-Bliss-PV-logotipo-primario-color@2x-8-1024x316.png" alt="Baby Bliss PV" />
            </Link>
            {/* Mostrar nombre del usuario */}
            <span className="text-xs text-gray-400 hidden md:block">Hola, {user?.display_name}</span>
          </div>

          <div className="hidden sm:flex sm:space-x-4 items-center">
            <NavItem to="/" icon={LayoutDashboard} label="Tablero" />
            <NavItem to="/nuevo" icon={PlusCircle} label="Crear" />
            <NavItem to="/configuracion" icon={Settings} label="Config" />

            {/* Divisor */}
            <div className="h-8 w-px bg-gray-200 mx-2"></div>

            {/* Botón Logout */}
            <button
                onClick={logout}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold text-rose-600 border border-rose-100 bg-rose-50 hover:bg-rose-100 transition-all"
                title="Cerrar Sesión"
            >
                <LogOut className="h-5 w-5" />
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
}
