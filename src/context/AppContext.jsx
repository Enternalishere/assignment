import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_TRANSACTIONS } from '../utils/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Try to load from localStorage, but use mock data if empty
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('finance_transactions');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  const [role, setRole] = useState(() => {
    return localStorage.getItem('app_role') || 'admin'; // Start as admin for easier dev
  });

  // Filter state
  const [filters, setFilters] = useState({
    search: '',
    category: 'All',
    type: 'All',
    sortBy: 'date',
    sortOrder: 'desc',
    dateRange: { from: null, to: null }
  });

  // Selected month for dashboard (e.g., '2026-04')
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().substring(0, 7));

  // Modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Toast state
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('finance_transactions', JSON.stringify(transactions));
    localStorage.setItem('app_role', role);
    
    // TODO: add date range validation later
    /* console.log("State synced to localStorage", { count: transactions.length, role }); */
  }, [transactions, role]);

  const addTransaction = (transaction) => {
    const newTx = {
      ...transaction,
      id: Math.random().toString(36).substr(2, 9),
      date: transaction.date || new Date().toISOString()
    };
    setTransactions(prev => [newTx, ...prev]);
    showToast('Transaction added!');
  };

  const editTransaction = (id, updatedData) => {
    setTransactions(prev => prev.map(tx => tx.id === id ? { ...tx, ...updatedData } : tx));
    showToast('Changes saved.');
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(tx => tx.id !== id));
    showToast('Transaction deleted.', 'error');
  };

  const setFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const value = {
    transactions,
    role,
    setRole,
    filters,
    setFilter,
    selectedMonth,
    setSelectedMonth,
    isAddModalOpen,
    setIsAddModalOpen,
    addTransaction,
    editTransaction,
    deleteTransaction,
    toast
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
