const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://nextapi-iota.vercel.app';

export const authAPI = {
  // Registrar nuevo usuario
  async register(userData) {
    try {
      console.log('Enviando datos de registro:', userData);
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });
      console.log('Respuesta del servidor:', response.status, response.statusText);
      
      if (!response.ok) {
        let errorMessage;
        try {
          const errorData = await response.json();
          console.log('Error data:', errorData); // Para debug
          
          // Manejar diferentes formatos de error
          if (typeof errorData === 'string') {
            errorMessage = errorData;
          } else if (errorData.detail) {
            errorMessage = Array.isArray(errorData.detail) ? errorData.detail.map(e => e.msg || e).join(', ') : errorData.detail;
          } else if (errorData.message) {
            errorMessage = errorData.message;
          } else if (errorData.error) {
            errorMessage = errorData.error;
          } else {
            errorMessage = JSON.stringify(errorData);
          }
        } catch {
          errorMessage = `Error ${response.status}: ${response.statusText}`;
        }
        throw new Error(errorMessage);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error registering user:', error);
      // Si es un error de red (no se puede conectar al servidor)
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        throw new Error('No se puede conectar al servidor. Verifica que tu API esté corriendo en https://nextapi-iota.vercel.app/');
      }
      throw error;
    }
  },

  // Iniciar sesión
  async login(credentials) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const errorMessage = errorData.detail || errorData.message || 'Credenciales inválidas';
        throw new Error(errorMessage);
      }
      
      const data = await response.json();
      
      // Guardar token en localStorage
      if (data.access_token) {
        localStorage.setItem('token', data.access_token);
      }
      
      return data;
    } catch (error) {
      console.error('Error logging in:', error);
      // Si es un error de red (no se puede conectar al servidor)
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        throw new Error('No se puede conectar al servidor. Verifica que tu API esté corriendo en https://nextapi-iota.vercel.app/');
      }
      throw error;
    }
  },

  // Obtener perfil del usuario actual
  async getProfile() {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/auth/me`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      if (!response.ok) {
        throw new Error('Error al obtener perfil');
      }
      return await response.json();
    } catch (error) {
      console.error('Error getting profile:', error);
      throw error;
    }
  },

  // Actualizar perfil del usuario actual
  async updateProfile(userData) {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/auth/me`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(userData),
      });
      if (!response.ok) {
        throw new Error('Error al actualizar perfil');
      }
      return await response.json();
    } catch (error) {
      console.error('Error updating profile:', error);
      throw error;
    }
  },

  // Eliminar cuenta del usuario actual
  async deleteAccount() {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/auth/me`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      if (!response.ok) {
        throw new Error('Error al eliminar cuenta');
      }
      localStorage.removeItem('token');
      return true;
    } catch (error) {
      console.error('Error deleting account:', error);
      throw error;
    }
  },

  // Cambiar contraseña
  async changePassword(passwordData) {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/auth/change-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(passwordData),
      });
      if (!response.ok) {
        throw new Error('Error al cambiar contraseña');
      }
      return await response.json();
    } catch (error) {
      console.error('Error changing password:', error);
      throw error;
    }
  },

  // Listar todos los usuarios (admin)
  async getUsers() {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/auth/users`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      if (!response.ok) {
        throw new Error('Error al obtener usuarios');
      }
      return await response.json();
    } catch (error) {
      console.error('Error getting users:', error);
      throw error;
    }
  },

  // Obtener usuario por ID (admin)
  async getUserById(userId) {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/auth/users/${userId}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      if (!response.ok) {
        throw new Error('Error al obtener usuario');
      }
      return await response.json();
    } catch (error) {
      console.error('Error getting user:', error);
      throw error;
    }
  },

  // Eliminar usuario por ID (admin)
  async deleteUser(userId) {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/auth/users/${userId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      if (!response.ok) {
        throw new Error('Error al eliminar usuario');
      }
      return true;
    } catch (error) {
      console.error('Error deleting user:', error);
      throw error;
    }
  },

  // Cerrar sesión
  logout() {
    localStorage.removeItem('token');
  },

  // Verificar si está autenticado
  isAuthenticated() {
    return !!localStorage.getItem('token');
  },

  // Obtener token
  getToken() {
    return localStorage.getItem('token');
  }
};
