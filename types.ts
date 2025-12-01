export type DocumentType = 'invoice' | 'quote';

export type PaymentStatus = 'paid' | 'pending' | 'overdue' | 'draft';

export interface Client {
  id: string;
  name: string;
  email: string;
  address: string;
  vatNumber?: string;
  phone?: string;
}

export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface Document {
  id: string;
  type: DocumentType;
  number: string;
  clientId: string;
  clientName: string; // Denormalized for display
  date: string; // ISO date
  dueDate: string; // ISO date
  items: LineItem[];
  subtotal: number;
  vatRate: number; // e.g., 0.15 for 15%
  vatAmount: number;
  total: number;
  status: PaymentStatus;
  notes?: string;
}

export interface UserSettings {
  companyName: string;
  vatEnabled: boolean;
  vatRate: number; // Percentage, e.g., 15
  currency: string;
  logoUrl?: string;
  primaryColor: string;
  paymentMethods: {
    payfast: boolean;
    yoco: boolean;
    ozow: boolean;
    eft: boolean;
  };
}