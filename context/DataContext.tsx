import React, { createContext, useContext, useState, useEffect } from 'react';
import { Client, Document, UserSettings } from '../types';
import { mockClients, mockDocuments, defaultSettings } from '../services/mockData';

interface DataContextType {
  documents: Document[];
  clients: Client[];
  settings: UserSettings;
  addDocument: (doc: Document) => void;
  updateDocument: (doc: Document) => void;
  deleteDocument: (id: string) => void;
  addClient: (client: Client) => void;
  updateSettings: (settings: UserSettings) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const STORAGE_KEY = 'zar_invoice_app_v1';

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Initialize state from LocalStorage or fallback to Mock Data
  const [documents, setDocuments] = useState<Document[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved).documents : mockDocuments;
  });

  const [clients, setClients] = useState<Client[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved).clients : mockClients;
  });

  const [settings, setSettings] = useState<UserSettings>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved).settings : defaultSettings;
  });

  // Persist to LocalStorage whenever state changes
  useEffect(() => {
    const data = { documents, clients, settings };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [documents, clients, settings]);

  const addDocument = (doc: Document) => {
    setDocuments((prev) => [...prev, doc]);
  };

  const updateDocument = (doc: Document) => {
    setDocuments((prev) => prev.map((d) => (d.id === doc.id ? doc : d)));
  };

  const deleteDocument = (id: string) => {
    setDocuments((prev) => prev.filter((d) => d.id !== id));
  };

  const addClient = (client: Client) => {
    setClients((prev) => [...prev, client]);
  };

  const updateSettings = (newSettings: UserSettings) => {
    setSettings(newSettings);
  };

  return (
    <DataContext.Provider
      value={{
        documents,
        clients,
        settings,
        addDocument,
        updateDocument,
        deleteDocument,
        addClient,
        updateSettings,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
