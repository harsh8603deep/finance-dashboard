import React from 'react';
import { DashboardProvider, useDashboard } from './context/DashboardContext';
import { Charts } from './components/Charts';
import { TransactionTable } from './components/Transactions';
import { Wallet, TrendingUp, ArrowDownCircle } from 'lucide-react';

const DashboardContent = () => {
  const { totals, role, setRole } = useDashboard();

  return (
    <div className="min-h-screen bg-cyan-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Finance Dashboard</h1>
            <p className="text-gray-500 font-semibold">Welcome, Harshdeep Singh</p>
          </div>
          <select 
            className="bg-white border p-2 rounded-lg text-sm font-semibold shadow-sm focus:ring-2 focus:ring-blue-500"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="viewer">View Only Mode</option>
            <option value="admin">Admin Editor Mode</option>
          </select>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl border shadow-sm flex items-center gap-4 hover:bg-blue-200">
            <div className="bg-blue-100 p-3 rounded-lg text-blue-600"><Wallet /></div>
            <div><p className="text-sm text-gray-500">Balance</p><h3 className="text-2xl font-bold">${totals.balance}</h3></div>
          </div>
          <div className="bg-white p-6 rounded-xl border shadow-sm flex items-center gap-4 hover:bg-green-200">
            <div className="bg-green-100 p-3 rounded-lg text-green-600"><TrendingUp /></div>
            <div><p className="text-sm text-gray-500">Income</p><h3 className="text-2xl font-bold text-green-600">${totals.income}</h3></div>
          </div>
          <div className="bg-white p-6 rounded-xl border shadow-sm flex items-center gap-4 hover:bg-red-200">
            <div className="bg-red-100 p-3 rounded-lg text-red-600"><ArrowDownCircle /></div>
            <div><p className="text-sm text-gray-500">Expenses</p><h3 className="text-2xl font-bold text-red-600">${totals.expenses}</h3></div>
          </div>
        </div>

        <Charts />
        <TransactionTable />
      </div>
    </div>
  );
};

export default function App() {
  return (
    <DashboardProvider>
      <DashboardContent />
    </DashboardProvider>
  );
}