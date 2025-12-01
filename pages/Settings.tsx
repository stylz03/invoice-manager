import React, { useState } from 'react';
import { useData } from '../context/DataContext';

const Settings: React.FC = () => {
  const { settings, updateSettings } = useData();
  const [localSettings, setLocalSettings] = useState(settings);

  const handleChange = (field: string, value: any) => {
    setLocalSettings({ ...localSettings, [field]: value });
  };

  const handlePaymentChange = (method: string, checked: boolean) => {
    setLocalSettings({
        ...localSettings,
        paymentMethods: {
            ...localSettings.paymentMethods,
            [method]: checked
        }
    });
  };

  const handleSave = () => {
    updateSettings(localSettings);
    alert('Settings saved successfully!');
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Settings</h1>

      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-6">Company Information</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-gray-700">Company Name</label>
            <input 
                type="text" 
                value={localSettings.companyName}
                onChange={(e) => handleChange('companyName', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 border p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Currency</label>
            <select 
                value={localSettings.currency} 
                onChange={(e) => handleChange('currency', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 border p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            >
                <option value="ZAR">ZAR (R)</option>
                <option value="USD">USD ($)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-6">Tax & Branding</h2>
        <div className="space-y-4">
             <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-sm font-medium text-gray-900">VAT Registered</h3>
                    <p className="text-sm text-gray-500">Enable VAT calculations on invoices.</p>
                </div>
                <div className="flex items-center">
                    <input 
                        type="checkbox" 
                        checked={localSettings.vatEnabled}
                        onChange={(e) => handleChange('vatEnabled', e.target.checked)}
                        className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded" 
                    />
                </div>
            </div>
             <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-sm font-medium text-gray-900">Brand Color</h3>
                    <p className="text-sm text-gray-500">Primary color for PDF exports and UI.</p>
                </div>
                <div className="flex items-center space-x-2">
                    <input 
                        type="color" 
                        value={localSettings.primaryColor}
                        onChange={(e) => handleChange('primaryColor', e.target.value)}
                        className="h-8 w-14 border rounded p-1" 
                    />
                    <span className="text-sm text-gray-500">{localSettings.primaryColor}</span>
                </div>
            </div>
        </div>
      </div>

      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-6">South African Payment Gateways</h2>
        <div className="space-y-4">
            {Object.entries(localSettings.paymentMethods).map(([method, enabled]) => (
                <div key={method} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                    <div className="capitalize">
                        <h3 className="text-sm font-medium text-gray-900">{method.replace('payfast', 'PayFast').replace('yoco', 'Yoco').replace('ozow', 'Ozow').replace('eft', 'EFT / Bank Transfer')}</h3>
                    </div>
                    <div>
                         <input 
                            type="checkbox" 
                            checked={enabled}
                            onChange={(e) => handlePaymentChange(method, e.target.checked)}
                            className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded" 
                        />
                    </div>
                </div>
            ))}
        </div>
      </div>

       <div className="flex justify-end">
            <button 
                onClick={handleSave}
                className="bg-indigo-600 text-white px-4 py-2 rounded-md shadow-sm text-sm font-medium hover:bg-indigo-700"
            >
                Save Settings
            </button>
       </div>
    </div>
  );
};

export default Settings;
