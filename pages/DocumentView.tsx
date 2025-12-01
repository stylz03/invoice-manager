import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { Document, Client } from '../types';
import { Printer, Edit, ArrowLeft, Download } from 'lucide-react';
import InvoiceTemplate from '../components/InvoiceTemplate';

const DocumentView: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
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

  if (!doc) return <div className="p-8 text-center text-gray-500">Document not found or loading...</div>;

  return (
    <div className="space-y-6">
      {/* Toolbar (Hidden when printing) */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 no-print">
        <button 
            onClick={() => navigate(`/${doc.type}s`)}
            className="text-gray-500 hover:text-gray-700 flex items-center text-sm font-medium"
        >
            <ArrowLeft className="w-4 h-4 mr-1"/> Back to {doc.type}s
        </button>
        <div className="flex items-center space-x-3">
             <Link 
                to={`/${doc.type}s/edit/${doc.id}`}
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
            >
                <Edit className="w-4 h-4 mr-2" />
                Edit
            </Link>
            <button 
                onClick={() => window.print()}
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
            >
                <Printer className="w-4 h-4 mr-2" />
                Download PDF / Print
            </button>
        </div>
      </div>

      {/* Template wrapper */}
      <div className="flex justify-center">
         <InvoiceTemplate doc={doc} client={client} settings={settings} />
      </div>
    </div>
  );
};

export default DocumentView;