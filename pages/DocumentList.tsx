import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Search, Trash2, FileText, ChevronRight, Eye } from 'lucide-react';
import { DocumentType } from '../types';
import { useData } from '../context/DataContext';

interface DocumentListProps {
  type: DocumentType;
}

const DocumentList: React.FC<DocumentListProps> = ({ type }) => {
  const { documents, deleteDocument } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  
  const filteredDocuments = documents.filter(d => d.type === type && (
    d.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.number.toLowerCase().includes(searchTerm.toLowerCase())
  ));

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR' }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleDelete = (e: React.MouseEvent, id: string, number: string) => {
    e.stopPropagation(); // Prevent row click
    if (window.confirm(`Are you sure you want to delete ${type} ${number}?`)) {
      deleteDocument(id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-gray-900 capitalize">{type}s</h1>
        <Link 
          to={`/${type}s/new`} 
          className="mt-2 sm:mt-0 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create {type === 'invoice' ? 'Invoice' : 'Quote'}
        </Link>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        {/* Filters */}
        <div className="px-4 py-5 border-b border-gray-200 sm:px-6 flex items-center justify-between bg-gray-50">
           <div className="relative rounded-md shadow-sm max-w-xs w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md h-10 border px-3"
              placeholder={`Search ${type}s...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* List */}
        <ul className="divide-y divide-gray-200">
          {filteredDocuments.map((doc) => (
            <li 
                key={doc.id} 
                onClick={() => navigate(`/${type}s/${doc.id}`)}
                className="hover:bg-gray-50 transition duration-150 ease-in-out cursor-pointer group"
            >
              <div className="px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center truncate">
                    <FileText className="h-5 w-5 text-gray-400 mr-3 group-hover:text-indigo-500 transition-colors" />
                    <p className="text-sm font-medium text-indigo-600 truncate">{doc.number}</p>
                    <span className={`ml-2 px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(doc.status)}`}>
                      {doc.status}
                    </span>
                  </div>
                  <div className="ml-2 flex-shrink-0 flex">
                    <p className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                      {doc.date}
                    </p>
                  </div>
                </div>
                <div className="mt-2 sm:flex sm:justify-between">
                  <div className="sm:flex">
                    <p className="flex items-center text-sm text-gray-500">
                      {doc.clientName}
                    </p>
                  </div>
                  <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 font-medium">
                    {formatCurrency(doc.total)}
                  </div>
                </div>
                
                {/* Actions */}
                <div className="mt-3 flex justify-end items-center sm:hidden">
                    <ChevronRight className="h-5 w-5 text-gray-400" />
                </div>
                
                <div className="hidden sm:flex justify-end mt-2 opacity-0 group-hover:opacity-100 transition-opacity gap-2">
                     <button 
                        onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/${type}s/${doc.id}`);
                        }}
                        className="text-gray-400 hover:text-indigo-600 p-1 rounded-full hover:bg-indigo-50 flex items-center text-xs"
                        title="View & Print"
                      >
                        <Eye className="h-4 w-4 mr-1" /> View PDF
                      </button>
                     <button 
                        onClick={(e) => handleDelete(e, doc.id, doc.number)}
                        className="text-red-400 hover:text-red-600 p-1 rounded-full hover:bg-red-50"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                </div>
              </div>
            </li>
          ))}
          {filteredDocuments.length === 0 && (
            <li className="px-4 py-12 text-center text-gray-500">
              <div className="flex flex-col items-center">
                <FileText className="h-12 w-12 text-gray-300 mb-3" />
                <p>No {type}s found.</p>
                <Link to={`/${type}s/new`} className="mt-2 text-indigo-600 hover:text-indigo-500 text-sm font-medium">
                  Create your first {type}
                </Link>
              </div>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default DocumentList;