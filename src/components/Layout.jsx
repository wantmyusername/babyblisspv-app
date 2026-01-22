import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

export default function Layout() {
  return (
    <>
      <Navbar />
      {/* Outlet es donde se renderizará el contenido de la página hija (Dashboard, Nuevo, etc) */}
      <Outlet />
    </>
  );
}
