import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Plus, 
  Search, 
  Filter, 
  ChevronLeft, 
  ChevronRight, 
  Pencil, 
  Trash2, 
  ArrowUpDown,
  Download,
  Tag
} from 'lucide-react';
import { formatCurrency, formatDate } from '../utils/formatters';
import EmptyState from '../components/EmptyState';
import TransactionModal from '../components/TransactionModal';
import { clsx } from 'clsx';

import { motion, AnimatePresence } from 'framer-motion';

const Transactions = () => {
  const { 
    transactions, 
    role, 
    addTransaction, 
    editTransaction, 
    deleteTransaction 
  } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });
  
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const filteredTransactions = useMemo(() => {
    let result = [...transactions];

    if (searchTerm) {
      result = result.filter(tx => 
        tx.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tx.merchant.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (categoryFilter !== 'All') {
      result = result.filter(tx => tx.category === categoryFilter);
    }

    if (typeFilter !== 'All') {
      result = result.filter(tx => tx.type === typeFilter);
    }

    // Intern touch: Leave one console.log in the filter logic
    console.log("filtered results", result.length);

    result.sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
      if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [transactions, searchTerm, categoryFilter, typeFilter, sortConfig]);

  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'desc' ? 'asc' : 'desc'
    }));
  };

  const handleAdd = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  const handleEdit = (tx) => {
    setEditingTransaction(tx);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this?')) {
      deleteTransaction(id);
    }
  };

  const handleSave = (data) => {
    if (editingTransaction) {
      editTransaction(editingTransaction.id, data);
    } else {
      addTransaction(data);
    }
  };

  const exportCSV = () => {
    const headers = ['Date', 'Merchant', 'Category', 'Type', 'Amount'];
    const rows = filteredTransactions.map(tx => [
      formatDate(tx.date),
      tx.merchant,
      tx.category,
      tx.type,
      tx.amount
    ]);
    
    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `data.csv`);
    link.click();
  };

  const categories = ['All', ...new Set(transactions.map(t => t.category))];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Transactions</h1>
        <div className="flex gap-2">
          {role === 'admin' && (
            <>
              <button onClick={exportCSV} className="btn-secondary text-sm">Export</button>
              <button onClick={handleAdd} className="btn-primary text-sm">Add New</button>
            </>
          )}
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-card flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded py-2 pl-9 pr-4 text-sm outline-none focus:border-green-500"
          />
        </div>
        <div className="flex gap-2">
          <select 
            className="bg-gray-50 border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-green-500"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
          <select 
            className="bg-gray-50 border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-green-500"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="All">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg shadow-card overflow-hidden">
        {paginatedTransactions.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-4 py-3 text-xs font-bold text-gray-500 uppercase cursor-pointer" onClick={() => handleSort('date')}>Date</th>
                  <th className="px-4 py-3 text-xs font-bold text-gray-500 uppercase">Merchant</th>
                  <th className="px-4 py-3 text-xs font-bold text-gray-500 uppercase">Category</th>
                  <th className="px-4 py-3 text-xs font-bold text-gray-500 uppercase cursor-pointer text-right" onClick={() => handleSort('amount')}>Amount</th>
                  {role === 'admin' && <th className="px-4 py-3 text-xs font-bold text-gray-500 uppercase text-right">Actions</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <AnimatePresence mode="popLayout">
                  {paginatedTransactions.map((tx, idx) => (
                    <motion.tr 
                      key={tx.id} 
                      layout
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ delay: idx * 0.03 }}
                      className={clsx("text-sm transition-colors", idx % 2 === 0 ? "bg-white" : "bg-gray-50/50", "hover:bg-green-50/30")}
                    >
                      <td className="px-4 py-3 whitespace-nowrap text-gray-600">{formatDate(tx.date)}</td>
                      <td className="px-4 py-3">
                        <div className="font-medium text-gray-900">{tx.merchant}</div>
                        <div className="text-xs text-gray-400 truncate max-w-[200px]">{tx.description}</div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-xs text-gray-500 px-2 py-0.5 border border-gray-200 rounded-full bg-white">{tx.category}</span>
                      </td>
                      <td className={clsx(
                        "px-4 py-3 text-right font-medium",
                        tx.type === 'income' ? "text-green-600" : "text-red-600"
                      )}>
                        {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                      </td>
                      {role === 'admin' && (
                        <td className="px-4 py-3 text-right">
                          <div className="flex justify-end gap-1">
                            <button onClick={() => handleEdit(tx)} className="p-1.5 text-gray-400 hover:text-blue-500"><Pencil size={14} /></button>
                            <button onClick={() => handleDelete(tx.id)} className="p-1.5 text-gray-400 hover:text-red-500"><Trash2 size={14} /></button>
                          </div>
                        </td>
                      )}
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState />
        )}

        {filteredTransactions.length > itemsPerPage && (
          <div className="px-4 py-3 border-t border-gray-200 flex items-center justify-between bg-gray-50">
            <div className="text-xs text-gray-500">Page {currentPage} of {totalPages}</div>
            <div className="flex gap-1">
              <button 
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-1 border border-gray-200 rounded bg-white disabled:opacity-50"
              >
                <ChevronLeft size={16} />
              </button>
              <button 
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-1 border border-gray-200 rounded bg-white disabled:opacity-50"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      <TransactionModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        initialData={editingTransaction}
      />
    </div>
  );
};

export default Transactions;
