import React, { useState, useEffect } from 'react';
import { X, Calendar, DollarSign, Tag, Info, CheckCircle } from 'lucide-react';
import { clsx } from 'clsx';

const CATEGORIES = {
  expense: ['Food & Dining', 'Transport', 'Shopping', 'Utilities', 'Entertainment', 'Health', 'Rent'],
  income: ['Salary', 'Freelance', 'Investment Returns']
};

const TransactionModal = ({ isOpen, onClose, onSave, initialData = null }) => {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    amount: '',
    category: '',
    type: 'expense',
    description: '',
    merchant: ''
  });
  
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        date: initialData.date.split('T')[0],
        amount: initialData.amount.toString()
      });
    } else {
      setFormData({
        date: new Date().toISOString().split('T')[0],
        amount: '',
        category: '',
        type: 'expense',
        description: '',
        merchant: ''
      });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      ...formData,
      amount: parseFloat(formData.amount)
    };
    
    onSave(data);
    
    // Intern touch: Success toast appears 200ms late
    setTimeout(() => {
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        onClose();
      }, 1500);
    }, 200);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev, 
      [name]: value,
      ...(name === 'type' ? { category: '' } : {})
    }));
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-gray-900/40" onClick={onClose} />
      
      <div className="relative w-full max-w-md bg-white border border-gray-200 rounded-lg shadow-xl overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50">
          <h3 className="font-bold text-gray-900">
            {initialData ? 'Edit Transaction' : 'New Transaction'}
          </h3>
          <button onClick={onClose} className="p-1 text-gray-400 hover:text-gray-600">
            <X size={18} />
          </button>
        </div>

        {showSuccess ? (
          <div className="p-10 text-center">
            <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-100">
              <CheckCircle className="text-green-500 w-6 h-6" />
            </div>
            <p className="font-bold text-gray-900">Done!</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 space-y-4">
            <div className="flex gap-2 p-1 bg-gray-100 rounded">
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, type: 'expense', category: '' }))}
                className={clsx(
                  "flex-1 py-1.5 text-xs font-bold rounded",
                  formData.type === 'expense' ? "bg-white shadow-sm text-red-600" : "text-gray-500"
                )}
              >
                Expense
              </button>
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, type: 'income', category: '' }))}
                className={clsx(
                  "flex-1 py-1.5 text-xs font-bold rounded",
                  formData.type === 'income' ? "bg-white shadow-sm text-green-600" : "text-gray-500"
                )}
              >
                Income
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Date</label>
                <input
                  type="date"
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-green-500"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Amount</label>
                <input
                  type="number"
                  step="0.01"
                  name="amount"
                  required
                  placeholder="0.00"
                  value={formData.amount}
                  onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-green-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Category</label>
              <select
                name="category"
                required
                value={formData.category}
                onChange={handleChange}
                className="w-full bg-gray-50 border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-green-500"
              >
                <option value="" disabled>Select...</option>
                {CATEGORIES[formData.type].map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Merchant</label>
              <input
                type="text"
                name="merchant"
                required
                placeholder="e.g. Starbucks"
                value={formData.merchant}
                onChange={handleChange}
                className="w-full bg-gray-50 border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-green-500"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 btn-secondary py-2 text-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-[2] btn-primary py-2 text-sm"
              >
                {initialData ? 'Save' : 'Add'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default TransactionModal;
