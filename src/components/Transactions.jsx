import { useDashboard } from '../context/DashboardContext';
import { Search, Plus, Edit2, Trash2 } from 'lucide-react';

export const TransactionTable = () => {
  const { filteredTransactions, searchTerm, setSearchTerm, role } = useDashboard();

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="p-6 border-b flex flex-col md:flex-row justify-between items-center gap-4">
        <h2 className="text-lg font-bold">Transaction History</h2>
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            <input 
              type="text" placeholder="Search category..." 
              className="pl-10 pr-4 py-2 border rounded-lg w-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* if user is admin then a  plus(+) button will be displayed for adding */}
          {role === 'admin' && (
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2 hover:bg-blue-700">
              <Plus size={16} /> Add
            </button>
          )}
        </div>
      </div>
      <div className="overflow-x-auto">
        {/* table for expenses or income */}
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-black-200 uppercase font-normal">
            <tr>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Type</th>
              <th className="px-6 py-4">Amount</th>
              {role === 'admin' && <th className="px-6 py-4">Actions</th>}
            </tr>
          </thead>

          {/* adds a line for clear and clean representation */}
          <tbody className="divide-y">
            {filteredTransactions.map((t) => (
              <tr key={t.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4">{t.date}</td>
                <td className="px-6 py-4 font-medium">{t.category}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${t.type === 'income' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {t.type}
                  </span>
                </td>
                <td className={`px-6 py-4 font-bold ${t.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                  ${t.amount.toLocaleString()}
                </td>
                
                {/* if user is admin adds a column for update and delete data from the table */}
                {role === 'admin' && (
                  <td className="px-6 py-4 flex gap-3">
                    <Edit2 size={16} className="text-gray-400 cursor-pointer hover:text-blue-600" />
                    <Trash2 size={16} className="text-gray-400 cursor-pointer hover:text-red-600" />
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};