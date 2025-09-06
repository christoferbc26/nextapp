const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://nextapi-iota.vercel.app';

// Helper function to get auth headers
const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : '',
  };
};

export const customerAPI = {
  // Obtener todos los customers
  async getAll() {
    try {
      const response = await fetch(`${API_BASE_URL}/customers/`, {
        headers: getAuthHeaders(),
      });
      if (!response.ok) {
        throw new Error('Error fetching customers');
      }
      return await response.json();
    } catch (error) {
      console.error('Error getting customers:', error);
      throw error;
    }
  },

  // Obtener un customer por ID
  async getById(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/customers/${id}`, {
        headers: getAuthHeaders(),
      });
      if (!response.ok) {
        throw new Error('Error fetching customer');
      }
      return await response.json();
    } catch (error) {
      console.error('Error getting customer:', error);
      throw error;
    }
  },

  // Crear un nuevo customer
  async create(customerData) {
    try {
      const response = await fetch(`${API_BASE_URL}/customers/`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(customerData),
      });
      if (!response.ok) {
        throw new Error('Error creating customer');
      }
      return await response.json();
    } catch (error) {
      console.error('Error creating customer:', error);
      throw error;
    }
  },

  // Actualizar un customer
  async update(id, customerData) {
    try {
      const response = await fetch(`${API_BASE_URL}/customers/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(customerData),
      });
      if (!response.ok) {
        throw new Error('Error updating customer');
      }
      return await response.json();
    } catch (error) {
      console.error('Error updating customer:', error);
      throw error;
    }
  },

  // Eliminar un customer
  async delete(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/customers/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });
      if (!response.ok) {
        throw new Error('Error deleting customer');
      }
      return true;
    } catch (error) {
      console.error('Error deleting customer:', error);
      throw error;
    }
  }
};
