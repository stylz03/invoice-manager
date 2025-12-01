import React, { useState } from 'react';
import { Menu, Bell, Search } from 'lucide-react';
import Sidebar from './Sidebar';

interface LayoutProps {
  children: React.ReactNode;
  companyName: string;
}

const Layout: React.FC<LayoutProps> = ({ children, companyName }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden print:h-auto print:overflow-visible">
      {/* Sidebar - Hidden on Print */}
      <div className="no-print">
         <Sidebar 
            isOpen={sidebarOpen} 
            setIsOpen={setSidebarOpen} 
            companyName={companyName}
        />
      </div>

      <div className="flex-1 flex flex-col overflow-hidden print:overflow-visible print:h-auto">
        {/* Header - Hidden on Print */}
        <header className="h-16 bg-white shadow-sm flex items-center justify-between px-4 sm:px-6 lg:px-8 z-10 no-print">
          <button 
            className="md:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>

          <div className="flex-1 flex justify-between items-center md:ml-4">
            <div className="flex-1 flex max-w-md ml-4 md:ml-0">
              <div className="relative w-full text-gray-400 focus-within:text-gray-600">
                <div className="absolute inset-y-0 left-0 flex items-center pointer-events-none">
                  <Search className="h-5 w-5" />
                </div>
                <input
                  name="search"
                  id="search"
                  className="block w-full h-full pl-8 pr-3 py-2 border-transparent text-gray-900 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-0 focus:border-transparent sm:text-sm"
                  placeholder="Search invoices, quotes, clients..."
                  type="search"
                />
              </div>
            </div>
            <div className="ml-4 flex items-center md:ml-6">
              <button className="bg-white p-1 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                <Bell className="h-6 w-6" />
              </button>
              <div className="ml-3 relative">
                <div>
                  <img
                    className="h-8 w-8 rounded-full"
                    src="https://picsum.photos/200"
                    alt="User avatar"
                  />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content - Remove padding on print */}
        <main className="flex-1 overflow-y-auto focus:outline-none p-4 sm:p-6 lg:p-8 print:p-0 print:overflow-visible print:h-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;