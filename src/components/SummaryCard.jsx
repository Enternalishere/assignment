import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { clsx } from 'clsx';
import { formatCurrency } from '../utils/formatters';

import { motion } from 'framer-motion';

const SummaryCard = ({ title, value, change, type = 'neutral', icon: Icon }) => {
  const isPositive = change >= 0;

  const typeColors = {
    income: "bg-green-50 text-green-600",
    expense: "bg-red-50 text-red-600",
    balance: "bg-blue-50 text-blue-600",
    savings: "bg-emerald-50 text-emerald-600",
    neutral: "bg-gray-50 text-gray-600",
  };

  return (
    <motion.div 
      whileHover={{ y: -4, scale: 1.02 }}
      className="bg-white border border-gray-200 rounded-lg p-5 shadow-card cursor-default transition-shadow hover:shadow-md"
    >
      <div className="flex items-center justify-between mb-3">
        <div className={clsx("p-2 rounded-full", typeColors[type] || typeColors.neutral)}>
          <Icon size={18} />
        </div>
        <div className={clsx(
          "text-xs font-medium",
          isPositive ? "text-green-600" : "text-red-600"
        )}>
          {isPositive ? '+' : ''}{change.toFixed(1)}%
        </div>
      </div>
      
      <div>
        <p className="text-gray-500 text-xs font-medium uppercase tracking-wider">{title}</p>
        <h3 className="text-xl font-semibold text-gray-900 mt-1">
          {title.includes('Rate') ? `${value}%` : formatCurrency(value)}
        </h3>
      </div>
    </motion.div>
  );
};

export default SummaryCard;
