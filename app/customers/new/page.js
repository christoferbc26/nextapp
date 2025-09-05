'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import CustomerForm from '../../../components/CustomerForm';
import { customerAPI } from '../../../lib/api';

export default function NewCustomer() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (customerData) => {
    setIsLoading(true);
    try {
      await customerAPI.create(customerData);
      router.push('/customers');
    } catch (error) {
      alert('Error al crear cliente: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    router.push('/customers');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className="mb-6">
          <Link 
            href="/customers" 
            className="text-blue-600 hover:text-blue-800 flex items-center mb-4"
          >
            ← Volver a clientes
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Nuevo Cliente</h1>
        </div>
        
        <CustomerForm
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}
