import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext'; // <--- IMPORTAR
import ProtectedRoute from './components/ProtectedRoute'; // <--- IMPORTAR
import Login from './pages/Login'; // <--- IMPORTAR
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import NewService from './pages/NewService';
import EditService from './pages/EditService';
import Settings from './pages/Settings';
import PrintView from './pages/PrintView';

function App() {
  return (
    <AuthProvider>
    {/* AGREGA EL BASENAME AQUÍ */}
      <BrowserRouter basename="/admin">

        <Routes>

          {/* Ruta Pública: Login */}
          <Route path="/login" element={<Login />} />

          {/* RUTAS PROTEGIDAS (Requieren Login) */}
          <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/nuevo" element={<NewService />} />
            <Route path="/editar/:id" element={<EditService />} />
            <Route path="/configuracion" element={<Settings />} />
          </Route>

          {/* El Print también debería estar protegido, aunque no tenga Navbar */}
          <Route path="/print/:id" element={
             <ProtectedRoute>
                <PrintView />
             </ProtectedRoute>
          } />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
