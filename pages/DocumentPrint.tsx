import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { Document, Client } from '../types';
import { Printer } from 'lucide-react';

const DocumentPrint: React.FC = () => {
  const { id } = useParams();
  const { documents, clients, settings } = useData();
  const [doc, setDoc] = useState<Document | null>(null);
  const [client, setClient] = useState<Client | null>(null);

  useEffect(() => {
    if (id) {
      const foundDoc = documents.find(d => d.id === id);
      if (foundDoc) {
        setDoc(foundDoc);
        const foundClient = clients.find(c => c.id === foundDoc.clientId);
        setClient(foundClient || null);
      }
    }
  }, [id, documents, clients]);

  if (!doc) return <div className="p-8 text-center">Loading document...</div>;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR' }).format(amount);
  };

  return (
    <div className="bg-gray-100 min-h-screen p-8 print:bg-white print:p-0">
      {/* Print Controls - Hidden when printing */}
      <div className="max-w-4xl mx-auto mb-6 flex justify-between items-center print:hidden">
        <button 
            onClick={() => window.close()}
            className="text-gray-600 hover:text-gray-800"
        >
            &larr; Close
        </button>
        <button 
            onClick={() => window.print()}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
        >
            <Printer className="w-4 h-4 mr-2" />
            Print / Save as PDF
        </button>
      </div>

      {/* Invoice Sheet */}
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-12 print:shadow-none print:w-full print:max-w-none">
        
        {/* Header */}
        <div className="flex justify-between items-start border-b pb-8">
            <div>
                <h1 className="text-4xl font-bold text-gray-900 uppercase tracking-wide">{doc.type}</h1>
                <p className="text-gray-500 mt-1">#{doc.number}</p>
                <div className={`mt-2 inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase ${
                    doc.status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                }`}>
                    {doc.status}
                </div>
            </div>
            <div className="text-right">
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
        <div className="flex justify-between mt-12">
            <div>
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Billed To</h3>
                {client ? (
                    <div className="text-gray-700">
                        <p className="font-bold text-lg">{client.name}</p>
                        <p>{client.address}</p>
                        <p>{client.email}</p>
                        {client.vatNumber && <p className="text-sm mt-1 text-gray-500">VAT: {client.vatNumber}</p>}
                    </div>
                ) : (
                    <p className="text-red-500">Client details not found</p>
                )}
            </div>
            <div className="text-right">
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
        <div className="mt-12">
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
            <div className="w-64 space-y-3">
                <div className="flex justify-between text-sm text-gray-600">
                    <span>Subtotal</span>
                    <span>{formatCurrency(doc.subtotal)}</span>
                </div>
                {settings.vatEnabled && (
                    <div className="flex justify-between text-sm text-gray-600">
                        <span>VAT ({settings.vatRate}%)</span>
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
        <div className="mt-16 pt-8 border-t border-gray-200">
            <h3 className="text-sm font-bold text-gray-900 mb-2">Payment Methods</h3>
            <div className="flex gap-4 text-xs text-gray-500">
                {settings.paymentMethods.eft && (
                    <div className="border rounded p-3 bg-gray-50">
                        <p className="font-bold text-gray-700">Bank Transfer (EFT)</p>
                        <p>Bank: Standard Bank</p>
                        <p>Acc: 123456789</p>
                        <p>Ref: {doc.number}</p>
                    </div>
                )}
                {settings.paymentMethods.payfast && (
                    <div className="border rounded p-3 bg-gray-50 flex items-center">
                        <p className="font-bold text-gray-700">PayFast / Credit Card</p>
                    </div>
                )}
            </div>
            
            <p className="mt-8 text-center text-xs text-gray-400">
                Thank you for your business.
            </p>
        </div>

      </div>
    </div>
  );
};

export default DocumentPrint;