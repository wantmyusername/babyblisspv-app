import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock } from 'lucide-react';

export default function Login() {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    const result = await login(formData.username, formData.password);
    
    if (result.success) {
      navigate('/'); // Redirigir al dashboard
    } else {
      setError('Usuario o contraseña incorrectos');
    }
  };

  return (
    <div className="flex min-h-screen flex-1 flex-col justify-center px-6 py-12 lg:px-8 bg-gray-100">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm bg-white p-8 rounded-xl shadow-lg">
        <div className="text-center">
            <img className="mx-auto h-12 w-auto" src="https://babyblisspv.com/wp-content/uploads/2025/07/Baby-Bliss-PV-logotipo-primario-color@2x-8-1024x316.png" alt="Baby Bliss" />
            <h2 className="mt-6 text-center text-2xl font-bold leading-9 text-gray-900">Iniciar Sesión</h2>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && (
             <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm text-center border border-red-200">
                 {error}
             </div>
          )}
          
          <div>
            <label className="block text-sm font-medium leading-6 text-gray-900">Usuario / Correo</label>
            <div className="mt-2">
              <input
                type="text"
                required
                className="input-modern"
                value={formData.username}
                onChange={e => setFormData({...formData, username: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium leading-6 text-gray-900">Contraseña</label>
            <div className="mt-2">
              <input
                type="password"
                required
                className="input-modern"
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
              />
            </div>
          </div>

          <div>

<button
  type="submit"
  className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-2.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 items-center gap-2"
>
  <Lock size={16} /> Entrar al Sistema de Rentas
</button>

<div className="mt-6 flex flex-col items-center gap-4">
  <span className="text-sm text-gray-500">- o -</span>

  <a
    href="https://babyblisspv.com/wp-login.php"
    target="_blank"
    rel="noopener noreferrer"
    className="flex w-full justify-center items-center gap-2 rounded-md border border-indigo-600 px-3 py-2.5 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
  >
    Administrar tienda del sitio
  </a>
</div>


          </div>
        </form>
      </div>
    </div>
  );
}
