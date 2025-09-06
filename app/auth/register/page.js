'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { authAPI } from '../../../lib/auth';

export default function RegisterPage() {
  //estas lineas usan el hook de useState de react.
  //useEstate permite crear estados locales dentro de un componente funcional.
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState(null);
  const router = useRouter();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await authAPI.register({ username, email, password });
      alert('Usuario registrado exitosamente');
      router.push('/auth/login');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  const testConnection = async () => {
    setConnectionStatus('Probando conexión...');
    try {
      // Probar con datos de prueba
      const testData = {
        username: 'test_user',
        email: 'test@example.com',
        password: 'test123'
      };
      
      const response = await fetch('https://nextapi-iota.vercel.app/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(testData),
      });
      
      const responseText = await response.text();
      console.log('Respuesta completa:', {
        status: response.status,
        statusText: response.statusText,
        headers: Object.fromEntries(response.headers.entries()),
        body: responseText
      });
      
      if (response.ok) {
        setConnectionStatus('✅ Conexión y endpoint funcionando correctamente');
      } else {
        setConnectionStatus(`⚠️ Servidor responde pero con error ${response.status}: ${responseText}`);
      }
    } catch (err) {
      console.error('Error de conexión:', err);
      setConnectionStatus('❌ No se puede conectar al servidor en https://nextapi-iota.vercel.app/');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white p-8 shadow-md rounded-md">
        <h2 className="text-2xl font-bold text-center mb-6">Registrar Usuario</h2>
        {error && <div className="text-red-500 mb-4">{error}</div>}
        <form onSubmit={handleRegister} className="space-y-4">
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
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
            {loading ? 'Registrando...' : 'Registrar'}
          </button>
        </form>
        
        <div className="mt-4 pt-4 border-t">
          <button
            type="button"
            onClick={testConnection}
            className="w-full bg-gray-600 text-white py-2 px-4 rounded-md hover:bg-gray-700 mb-3"
          >
            Probar Conexión al Servidor
          </button>
          {connectionStatus && (
            <div className={`text-sm p-2 rounded ${connectionStatus.includes('✅') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              {connectionStatus}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

