import React, { useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { Sparkles, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';
import { analyzeFinancialHealth } from '../services/geminiService';
import { useData } from '../context/DataContext';
import ReactMarkdown from 'react-markdown';

const Dashboard: React.FC = () => {
  const { documents } = useData();
  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [loadingAi, setLoadingAi] = useState<boolean>(false);

  // Calculate stats
  const totalRevenue = documents
    .filter(d => d.type === 'invoice' && d.status === 'paid')
    .reduce((sum, d) => sum + d.total, 0);

  const outstanding = documents
    .filter(d => d.type === 'invoice' && (d.status === 'pending' || d.status === 'overdue'))
    .reduce((sum, d) => sum + d.total, 0);

  const pendingQuotes = documents
    .filter(d => d.type === 'quote' && d.status === 'pending')
    .length;

  // Simple aggregation for chart (last 6 months logic could be added here)
  // For now, we mock the monthly spread based on data presence to show the chart working
  const chartData = [
    { name: 'Aug', revenue: 4000 },
    { name: 'Sep', revenue: 3000 },
    { name: 'Oct', revenue: 9700 },
    { name: 'Nov', revenue: 2000 },
    { name: 'Dec', revenue: 12000 },
  ];

  const handleGetInsights = async () => {
    setLoadingAi(true);
    const result = await analyzeFinancialHealth(documents);
    setAiAnalysis(result);
    setLoadingAi(false);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR' }).format(amount);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <div className="mt-2 sm:mt-0">
          <button 
            onClick={handleGetInsights}
            disabled={loadingAi}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none disabled:opacity-50 transition-all"
          >
            <Sparkles className="h-4 w-4 mr-2" />
            {loadingAi ? 'Analyzing...' : 'AI Financial Insights'}
          </button>
        </div>
      </div>

      {aiAnalysis && (
        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-100 rounded-lg p-6 shadow-sm">
           <h3 className="flex items-center text-indigo-900 font-semibold mb-2">
             <Sparkles className="w-5 h-5 mr-2 text-indigo-600" />
             AI Analysis
           </h3>
           <div className="prose prose-sm text-indigo-800 max-w-none">
             <ReactMarkdown>{aiAnalysis}</ReactMarkdown>
           </div>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {/* Total Revenue */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-green-100 rounded-md p-3">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Total Revenue (Paid)</dt>
                  <dd className="text-2xl font-semibold text-gray-900">{formatCurrency(totalRevenue)}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        {/* Outstanding */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-red-100 rounded-md p-3">
                <AlertCircle className="h-6 w-6 text-red-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Outstanding Invoices</dt>
                  <dd className="text-2xl font-semibold text-gray-900">{formatCurrency(outstanding)}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        {/* Pending Quotes */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-blue-100 rounded-md p-3">
                <CheckCircle className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Pending Quotes</dt>
                  <dd className="text-2xl font-semibold text-gray-900">{pendingQuotes}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white shadow rounded-lg p-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Revenue Overview</h3>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `R${value}`} />
              <Tooltip 
                formatter={(value: number) => [`R${value}`, 'Revenue']}
                cursor={{ fill: '#f3f4f6' }}
              />
              <Bar dataKey="revenue" fill="#4f46e5" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
