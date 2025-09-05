
//importaciones y declaracion del componente
'use client'; //indica que el archivo se ejecuta en el cliente y no en el servidor
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { authAPI } from '../../../lib/auth';

//definicion del componente
export default function LoginPage() {//define el componenete principal de la pagina login 

  //estados locales para manejar el formulario de inicio de sesion
  const [username, setUsername] = useState('');//guarda el nombre del usuario, y actualiza el estado en username
  const [password, setPassword] = useState('');//guarda la contraseña y actualiza la contraseña
  const [error, setError] = useState(null);//guarda mensajes de error si ocurre alguno, y actuliza el error
  const [loading, setLoading] = useState(false);//indica si la peticion de login esta en proceso y la actualiza
  const router = useRouter();//permite redireccionar a otras paginas

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await authAPI.login({ username, password });
      router.push('/customers');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white p-8 shadow-md rounded-md">
        <h2 className="text-2xl font-bold text-center mb-6">Iniciar Sesión</h2>
        {error && <div className="text-red-500 mb-4">{error}</div>}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Usuario</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
          >
            {loading ? 'Cargando...' : 'Ingresar'}
          </button>
        </form>
      </div>
    </div>
  );
}

