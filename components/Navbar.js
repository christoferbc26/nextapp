'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authAPI } from '../lib/auth';

export default function Navbar() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const getUser = async () => {
      try {
        const userData = await authAPI.getProfile();
        setUser(userData);
      } catch (error) {
        console.error('Error getting user profile:', error);
      }
    };

    if (authAPI.isAuthenticated()) {
      getUser();
    }
  }, []);

  const handleLogout = () => {
    authAPI.logout();
    router.push('/auth/login');
  };

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-4">
            <Link href="/customers" className="text-xl font-bold text-gray-800">
              Gestión de Clientes
            </Link>
            <Link href="/customers" className="text-gray-600 hover:text-gray-800">
              Clientes
            </Link>
            <Link href="/users" className="text-gray-600 hover:text-gray-800">
              Usuarios
            </Link>
            <Link href="/profile" className="text-gray-600 hover:text-gray-800">
              Mi Perfil
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            {user && (
              <span className="text-gray-600">
                Bienvenido, {user.username}
              </span>
            )}
            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
