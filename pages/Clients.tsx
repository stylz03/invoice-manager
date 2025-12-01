import React from 'react';
import { Mail, MapPin, Phone, Plus } from 'lucide-react';
import { useData } from '../context/DataContext';

const Clients: React.FC = () => {
  const { clients, addClient } = useData();

  const handleAddClient = () => {
    // Simple prompt for demo purposes. Ideally, this should be a modal.
    const name = prompt("Enter Client Name:");
    if (name) {
        addClient({
            id: Math.random().toString(36).substr(2, 9),
            name,
            email: 'email@example.com',
            address: '123 Street, City',
            phone: '',
            vatNumber: ''
        });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Clients</h1>
        <button 
            onClick={handleAddClient}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Client
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {clients.map((client) => (
          <div key={client.id} className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <span className="h-12 w-12 rounded-full bg-indigo-100 flex items-center justify-center text-lg font-bold text-indigo-600">
                    {client.name.charAt(0)}
                  </span>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">{client.name}</h3>
                  <p className="text-sm text-gray-500">VAT: {client.vatNumber || 'N/A'}</p>
                </div>
              </div>
              <div className="mt-6 space-y-3">
                <div className="flex items-center text-sm text-gray-500">
                  <Mail className="flex-shrink-0 mr-2 h-4 w-4 text-gray-400" />
                  <span className="truncate">{client.email}</span>
                </div>
                {client.phone && (
                  <div className="flex items-center text-sm text-gray-500">
                    <Phone className="flex-shrink-0 mr-2 h-4 w-4 text-gray-400" />
                    <span>{client.phone}</span>
                  </div>
                )}
                <div className="flex items-start text-sm text-gray-500">
                  <MapPin className="flex-shrink-0 mr-2 h-4 w-4 text-gray-400 mt-0.5" />
                  <span>{client.address}</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 px-6 py-3 border-t border-gray-200">
              <div className="text-sm">
                <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500">
                  View details &rarr;
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Clients;
