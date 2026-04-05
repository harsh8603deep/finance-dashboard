import React, { createContext, useContext, useState, useMemo } from 'react';

const DashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
  const [role, setRole] = useState('admin'); // 'admin' or 'viewer'
  const [searchTerm, setSearchTerm] = useState('');
  
  // Mock Data
  const [transactions, setTransactions] = useState([
    { id: 1, date: '2026-03-15', amount: 60000, category: 'Salary', type: 'income' },
    { id: 2, date: '2026-03-28', amount: 6000, category: 'Groceries', type: 'expense' },
    { id: 3, date: '2026-04-8', amount: 1000, category: 'Subscription', type: 'expense' },
    { id: 4, date: '2026-04-19', amount: 10000, category: 'Freelance', type: 'income' },
    { id: 5, date: '2026-05-5', amount: 4000, category: 'Dining', type: 'expense' },
    { id: 5, date: '2026-05-16', amount: 15000, category: 'House-Rent', type: 'expense' },
  ]);

  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => 
      t.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [transactions, searchTerm]);

  // calculating total balance from expenses and income
  const totals = useMemo(() => {
    const income = transactions.filter(t => t.type === 'income').reduce((a, b) => a + b.amount, 0);
    const expenses = transactions.filter(t => t.type === 'expense').reduce((a, b) => a + b.amount, 0);
    return { income, expenses, balance: income - expenses };
  }, [transactions]);

  return (
    <DashboardContext.Provider value={{ 
      role, setRole, transactions, filteredTransactions, totals, searchTerm, setSearchTerm 
    }}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => useContext(DashboardContext);