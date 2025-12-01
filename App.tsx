import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import DocumentList from './pages/DocumentList';
import DocumentForm from './pages/DocumentForm';
import DocumentView from './pages/DocumentView';
import Clients from './pages/Clients';
import Settings from './pages/Settings';
import { DataProvider, useData } from './context/DataContext';

// Wrapper component to access context for company name
const MainLayout: React.FC = () => {
  const { settings } = useData();
  return (
    <Layout companyName={settings.companyName}>
      <Outlet />
    </Layout>
  );
};

const App: React.FC = () => {
  // Simulating user state
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  if (!isAuthenticated) {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                 <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                    Sign in to your account
                 </h2>
            </div>
            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
                     <button 
                        onClick={() => setIsAuthenticated(true)}
                        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none"
                     >
                         Log In (Mock)
                     </button>
                </div>
            </div>
        </div>
    );
  }

  return (
    <DataProvider>
      <Router>
        <Routes>
          {/* Main App Routes (With Sidebar) */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<Dashboard />} />
            
            <Route path="/invoices" element={<DocumentList type="invoice" />} />
            <Route path="/invoices/:id" element={<DocumentView />} />
            <Route path="/invoices/new" element={<DocumentForm type="invoice" />} />
            <Route path="/invoices/edit/:id" element={<DocumentForm type="invoice" />} />
            
            <Route path="/quotes" element={<DocumentList type="quote" />} />
            <Route path="/quotes/:id" element={<DocumentView />} />
            <Route path="/quotes/new" element={<DocumentForm type="quote" />} />
            <Route path="/quotes/edit/:id" element={<DocumentForm type="quote" />} />
            
            <Route path="/clients" element={<Clients />} />
            <Route path="/settings" element={<Settings />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </DataProvider>
  );
};

export default App;