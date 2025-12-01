import React from 'react';
import { Document, Client, UserSettings } from '../types';

interface InvoiceTemplateProps {
  doc: Document;
  client: Client | null;
  settings: UserSettings;
}

const InvoiceTemplate: React.FC<InvoiceTemplateProps> = ({ doc, client, settings }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR' }).format(amount);
  };

  return (
    <div className="bg-white shadow-lg rounded-lg p-8 md:p-12 print:shadow-none print:p-0 w-full max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start border-b pb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 uppercase tracking-wide">{doc.type}</h1>
          <p className="text-gray-500 mt-1">#{doc.number}</p>
          <div className={`mt-2 inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase ${
            doc.status === 'paid' ? 'bg-green-100 text-green-800' : 
            doc.status === 'overdue' ? 'bg-red-100 text-red-800' :
            'bg-gray-100 text-gray-800'
          }`}>
            {doc.status}
          </div>
        </div>
        <div className="mt-4 md:mt-0 md:text-right">
          <h2 className="text-xl font-bold text-gray-900" style={{ color: settings.primaryColor }}>{settings.companyName}</h2>
          <div className="text-gray-500 text-sm mt-2">
            <p>123 Business Road</p>
            <p>Sandton, Johannesburg</p>
            <p>South Africa</p>
            <p>contact@example.com</p>
          </div>
        </div>
      </div>

      {/* Client & Dates */}
      <div className="flex flex-col md:flex-row justify-between mt-8 md:mt-12 gap-8">
        <div>
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Billed To</h3>
          {client ? (
            <div className="text-gray-700">
              <p className="font-bold text-lg">{client.name}</p>
              <p className="whitespace-pre-wrap">{client.address}</p>
              <p>{client.email}</p>
              {client.vatNumber && <p className="text-sm mt-1 text-gray-500">VAT: {client.vatNumber}</p>}
            </div>
          ) : (
            <p className="text-red-500">Client details not found</p>
          )}
        </div>
        <div className="md:text-right">
          <div className="mb-4">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Date Issued</h3>
            <p className="font-medium text-gray-900">{doc.date}</p>
          </div>
          <div>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Due Date</h3>
            <p className="font-medium text-gray-900">{doc.dueDate}</p>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <div className="mt-12 overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="pb-3 font-bold text-gray-500 text-xs uppercase tracking-wider w-1/2">Description</th>
              <th className="pb-3 font-bold text-gray-500 text-xs uppercase tracking-wider text-center">Qty</th>
              <th className="pb-3 font-bold text-gray-500 text-xs uppercase tracking-wider text-right">Price</th>
              <th className="pb-3 font-bold text-gray-500 text-xs uppercase tracking-wider text-right">Total</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 text-sm">
            {doc.items.map((item, idx) => (
              <tr key={idx} className="border-b border-gray-100 last:border-0">
                <td className="py-4 pr-4">
                  <p className="font-medium text-gray-900">{item.description}</p>
                </td>
                <td className="py-4 text-center">{item.quantity}</td>
                <td className="py-4 text-right">R{item.unitPrice.toFixed(2)}</td>
                <td className="py-4 text-right font-medium">R{(item.quantity * item.unitPrice).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div className="mt-8 flex justify-end">
        <div className="w-full md:w-64 space-y-3">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Subtotal</span>
            <span>{formatCurrency(doc.subtotal)}</span>
          </div>
          {settings.vatEnabled && (
            <div className="flex justify-between text-sm text-gray-600">
              <span>VAT ({(doc.vatRate * 100).toFixed(0)}%)</span>
              <span>{formatCurrency(doc.vatAmount)}</span>
            </div>
          )}
          <div className="flex justify-between text-lg font-bold text-gray-900 border-t border-gray-200 pt-3">
            <span>Total</span>
            <span style={{ color: settings.primaryColor }}>{formatCurrency(doc.total)}</span>
          </div>
        </div>
      </div>

      {/* Payment Footer */}
      <div className="mt-16 pt-8 border-t border-gray-200 avoid-break-inside">
        <h3 className="text-sm font-bold text-gray-900 mb-2">Payment Methods</h3>
        <div className="flex flex-col md:flex-row gap-4 text-xs text-gray-500">
          {settings.paymentMethods.eft && (
            <div className="border rounded p-3 bg-gray-50 flex-1">
              <p className="font-bold text-gray-700">Bank Transfer (EFT)</p>
              <p>Bank: Standard Bank</p>
              <p>Acc: 123456789</p>
              <p>Ref: {doc.number}</p>
            </div>
          )}
          {settings.paymentMethods.payfast && (
            <div className="border rounded p-3 bg-gray-50 flex-1 flex items-center justify-center">
               <p className="font-bold text-gray-700">PayFast / Credit Card Available</p>
            </div>
          )}
        </div>
        
        <p className="mt-8 text-center text-xs text-gray-400">
          Thank you for your business.
        </p>
      </div>
    </div>
  );
};

export default InvoiceTemplate;