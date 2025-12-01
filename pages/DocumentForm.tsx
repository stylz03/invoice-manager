import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Plus, Trash2, Save, Sparkles, ArrowLeft } from 'lucide-react';
import { Document, DocumentType, LineItem } from '../types';
import { generateLineItemDescription } from '../services/geminiService';
import { useData } from '../context/DataContext';

interface DocumentFormProps {
  type: DocumentType;
}

const DocumentForm: React.FC<DocumentFormProps> = ({ type }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { documents, clients, settings, addDocument, updateDocument } = useData();
  const isEdit = !!id;

  const [document, setDocument] = useState<Partial<Document>>({
    type,
    number: `NEW-${Math.floor(Math.random() * 1000)}`,
    date: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    items: [{ id: '1', description: '', quantity: 1, unitPrice: 0 }],
    status: 'draft',
    vatRate: settings.vatEnabled ? settings.vatRate / 100 : 0,
  });

  const [items, setItems] = useState<LineItem[]>(document.items || []);
  const [loadingAiIndex, setLoadingAiIndex] = useState<number | null>(null);

  // Load existing data if editing
  useEffect(() => {
    if (isEdit && id) {
      const found = documents.find(d => d.id === id);
      if (found) {
        setDocument(found);
        setItems(found.items);
      }
    } else if (!isEdit) {
      // If creating new, re-sync VAT rate from settings just in case
      setDocument(prev => ({
        ...prev,
        vatRate: settings.vatEnabled ? settings.vatRate / 100 : 0
      }));
    }
  }, [id, isEdit, documents, settings]);

  const handleAddItem = () => {
    setItems([...items, { id: Math.random().toString(), description: '', quantity: 1, unitPrice: 0 }]);
  };

  const handleRemoveItem = (index: number) => {
    const newItems = [...items];
    newItems.splice(index, 1);
    setItems(newItems);
  };

  const handleItemChange = (index: number, field: keyof LineItem, value: any) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    setItems(newItems);
  };

  const handleAiDescription = async (index: number) => {
    const currentDesc = items[index].description;
    if (!currentDesc) return;
    
    setLoadingAiIndex(index);
    const generated = await generateLineItemDescription(currentDesc);
    handleItemChange(index, 'description', generated);
    setLoadingAiIndex(null);
  };

  // Calculations
  const subtotal = items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
  const vatAmount = subtotal * (document.vatRate || 0);
  const total = subtotal + vatAmount;

  const handleSave = () => {
    if (!document.clientId || !document.date) {
        alert("Please select a client and date.");
        return;
    }

    const docToSave: Document = {
      ...(document as Document),
      id: isEdit && id ? id : Math.random().toString(36).substr(2, 9),
      items,
      subtotal,
      vatAmount,
      total,
    };

    if (isEdit) {
        updateDocument(docToSave);
    } else {
        addDocument(docToSave);
    }
    navigate(`/${type}s`);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      <div className="flex items-center justify-between">
        <button 
            onClick={() => navigate(-1)}
            className="text-gray-500 hover:text-gray-700 flex items-center"
        >
            <ArrowLeft className="w-4 h-4 mr-1"/> Back
        </button>
        <h1 className="text-2xl font-bold text-gray-900 capitalize">{isEdit ? 'Edit' : 'New'} {type}</h1>
      </div>

      <div className="bg-white shadow rounded-lg p-6 space-y-6">
        {/* Header Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Client</label>
            <div className="flex gap-2">
                <select 
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
                value={document.clientId || ''}
                onChange={(e) => {
                    const client = clients.find(c => c.id === e.target.value);
                    setDocument({ ...document, clientId: e.target.value, clientName: client?.name });
                }}
                >
                <option value="">Select a client</option>
                {clients.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                ))}
                </select>
            </div>
            {clients.length === 0 && <p className="text-xs text-red-500 mt-1">No clients found. Go to Clients page to add one.</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Document Number</label>
            <input 
              type="text" 
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
              value={document.number}
              onChange={(e) => setDocument({ ...document, number: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Date</label>
            <input 
              type="date" 
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
              value={document.date}
              onChange={(e) => setDocument({ ...document, date: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Due Date</label>
            <input 
              type="date" 
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
              value={document.dueDate}
              onChange={(e) => setDocument({ ...document, dueDate: e.target.value })}
            />
          </div>
          
          <div>
             <label className="block text-sm font-medium text-gray-700">Status</label>
             <select
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2 capitalize"
                value={document.status}
                onChange={(e) => setDocument({...document, status: e.target.value as any})}
             >
                 <option value="draft">Draft</option>
                 <option value="pending">Pending</option>
                 <option value="paid">Paid</option>
                 <option value="overdue">Overdue</option>
             </select>
          </div>
        </div>

        {/* Line Items */}
        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Line Items</h3>
          <div className="space-y-4">
            {items.map((item, index) => (
              <div key={item.id} className="flex flex-col sm:flex-row gap-4 items-start sm:items-center bg-gray-50 p-4 rounded-md">
                <div className="flex-1 w-full">
                  <div className="flex justify-between mb-1">
                      <label className="text-xs font-medium text-gray-500">Description</label>
                      <button 
                        onClick={() => handleAiDescription(index)}
                        disabled={loadingAiIndex === index || !item.description}
                        className="text-xs text-indigo-600 hover:text-indigo-800 flex items-center disabled:opacity-50"
                        title="Enhance with AI"
                      >
                         <Sparkles className="w-3 h-3 mr-1" />
                         {loadingAiIndex === index ? 'Generating...' : 'Enhance'}
                      </button>
                  </div>
                  <input 
                    type="text" 
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
                    placeholder="Item description"
                    value={item.description}
                    onChange={(e) => handleItemChange(index, 'description', e.target.value)}
                  />
                </div>
                <div className="w-24">
                  <label className="block text-xs font-medium text-gray-500 mb-1">Qty</label>
                  <input 
                    type="number" 
                    min="1"
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
                    value={item.quantity}
                    onChange={(e) => handleItemChange(index, 'quantity', parseFloat(e.target.value))}
                  />
                </div>
                <div className="w-32">
                  <label className="block text-xs font-medium text-gray-500 mb-1">Price (ZAR)</label>
                  <input 
                    type="number"
                    min="0" 
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
                    value={item.unitPrice}
                    onChange={(e) => handleItemChange(index, 'unitPrice', parseFloat(e.target.value))}
                  />
                </div>
                <div className="w-24 text-right pt-5 font-medium text-gray-700">
                  R{(item.quantity * item.unitPrice).toFixed(2)}
                </div>
                <button 
                  onClick={() => handleRemoveItem(index)}
                  className="text-red-500 hover:text-red-700 p-2 mt-4 sm:mt-0"
                  tabIndex={-1}
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
          <button 
            onClick={handleAddItem}
            className="mt-4 inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-500"
          >
            <Plus className="w-4 h-4 mr-1" /> Add Item
          </button>
        </div>

        {/* Totals */}
        <div className="border-t border-gray-200 pt-6 flex justify-end">
          <div className="w-full sm:w-1/2 md:w-1/3 space-y-3">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Subtotal</span>
              <span>R{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>VAT ({(document.vatRate! * 100).toFixed(0)}%)</span>
              <span>R{vatAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold text-gray-900 border-t pt-3">
              <span>Total (ZAR)</span>
              <span>R{total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="border-t border-gray-200 pt-6 flex justify-end space-x-3">
            <button 
                onClick={() => navigate(`/${type}s`)}
                className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
            >
                Cancel
            </button>
            <button 
                onClick={handleSave}
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
            >
                <Save className="w-4 h-4 mr-2" />
                Save {type === 'invoice' ? 'Invoice' : 'Quote'}
            </button>
        </div>
      </div>
    </div>
  );
};

export default DocumentForm;
