import { Client, Document, UserSettings } from '../types';

export const mockClients: Client[] = [
  { id: '1', name: 'Acme Corp SA', email: 'accounts@acme.co.za', address: '123 Rivonia Rd, Sandton, 2196', vatNumber: '4012345678', phone: '+27 11 123 4567' },
  { id: '2', name: 'Cape Tech Solutions', email: 'billing@capetech.co.za', address: '45 Long St, Cape Town, 8001', vatNumber: '4987654321', phone: '+27 21 987 6543' },
  { id: '3', name: 'Durban Logistics', email: 'finance@dbnlog.co.za', address: '88 Umhlanga Rocks Dr, Durban, 4051', phone: '+27 31 555 1234' },
];

export const mockDocuments: Document[] = [
  {
    id: '101',
    type: 'invoice',
    number: 'INV-001',
    clientId: '1',
    clientName: 'Acme Corp SA',
    date: '2023-10-25',
    dueDate: '2023-11-25',
    items: [
      { id: 'i1', description: 'Web Development Services', quantity: 10, unitPrice: 850 },
      { id: 'i2', description: 'Hosting (Annual)', quantity: 1, unitPrice: 1200 },
    ],
    subtotal: 9700,
    vatRate: 0.15,
    vatAmount: 1455,
    total: 11155,
    status: 'paid',
  },
  {
    id: '102',
    type: 'invoice',
    number: 'INV-002',
    clientId: '2',
    clientName: 'Cape Tech Solutions',
    date: '2023-11-05',
    dueDate: '2023-11-12',
    items: [
      { id: 'i3', description: 'Consulting - API Integration', quantity: 5, unitPrice: 1500 },
    ],
    subtotal: 7500,
    vatRate: 0.15,
    vatAmount: 1125,
    total: 8625,
    status: 'overdue',
  },
  {
    id: '103',
    type: 'quote',
    number: 'QT-1001',
    clientId: '3',
    clientName: 'Durban Logistics',
    date: '2023-11-10',
    dueDate: '2023-12-10',
    items: [
      { id: 'i4', description: 'Fleet Management System UI', quantity: 1, unitPrice: 45000 },
    ],
    subtotal: 45000,
    vatRate: 0.15,
    vatAmount: 6750,
    total: 51750,
    status: 'pending',
  },
];

export const defaultSettings: UserSettings = {
  companyName: 'My Creative Agency',
  vatEnabled: true,
  vatRate: 15,
  currency: 'ZAR',
  primaryColor: '#4f46e5',
  paymentMethods: {
    payfast: true,
    yoco: true,
    ozow: false,
    eft: true
  }
};