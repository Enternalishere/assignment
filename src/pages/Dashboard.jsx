import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import SummaryCard from '../components/SummaryCard';
import { 
  Wallet, 
  ArrowUpCircle, 
  ArrowDownCircle, 
  Percent,
  Calendar,
  ChevronRight
} from 'lucide-react';
import { 
  AreaChart, Area, 
  BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { getSummaryStats, getChartData } from '../utils/financeUtils';
import { formatCurrency } from '../utils/formatters';

import { motion } from 'framer-motion';

const COLORS = ['#16a34a', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

const Dashboard = () => {
  const { transactions, selectedMonth } = useApp();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    // Simulated load
    const timer = setTimeout(() => {
      const s = getSummaryStats(transactions, selectedMonth);
      const c = getChartData(transactions);
      setStats(s);
      setChartData(c);
      setLoading(false);
    }, 400); // Faster load for intern feel
    return () => clearTimeout(timer);
  }, [transactions, selectedMonth]);

  if (loading) {
    return (
      <div className="p-4">
        <div className="h-8 w-48 bg-gray-200 rounded mb-8 animate-pulse"></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-32 bg-gray-100 rounded border border-gray-200 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 text-sm mt-0.5">Overview of your recent activity</p>
        </div>
        <div className="flex items-center gap-2 bg-white border border-gray-200 p-1 rounded-md">
          <Calendar size={16} className="text-gray-400 ml-2" />
          <select 
            className="bg-transparent text-gray-700 border-none focus:ring-0 cursor-pointer pr-8 text-sm py-1"
            defaultValue={selectedMonth}
          >
            <option value="2026-04">April 2026</option>
            <option value="2026-03">March 2026</option>
            <option value="2026-02">February 2026</option>
          </select>
        </div>
      </div>

      {/* Summary Cards - CSS Grid with gap-4 */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <motion.div variants={itemVariants}>
          <SummaryCard 
            title="Total Balance" 
            value={stats.balance.value} 
            change={stats.balance.change} 
            type="balance"
            icon={Wallet} 
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <SummaryCard 
            title="Monthly Income" 
            value={stats.income.value} 
            change={stats.income.change} 
            type="income"
            icon={ArrowUpCircle} 
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <SummaryCard 
            title="Monthly Expenses" 
            value={stats.expense.value} 
            change={stats.expense.change} 
            type="expense"
            icon={ArrowDownCircle} 
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <SummaryCard 
            title="Savings Rate" 
            value={stats.savingsRate.value.toFixed(1)} 
            change={stats.savingsRate.change} 
            type="savings"
            icon={Percent} 
          />
        </motion.div>
      </motion.div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Balance Area Chart */}
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-lg p-6 shadow-card overflow-hidden">
          <h3 className="text-base font-bold text-gray-900 mb-6">Income vs Expenses Trend</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData.balanceTrend} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#9ca3af', fontSize: 11 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#9ca3af', fontSize: 11 }}
                  tickFormatter={(val) => `$${val/1000}k`}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#ffffff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '4px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="income" 
                  stroke="#16a34a" 
                  strokeWidth={2}
                  fill="#16a34a" 
                  fillOpacity={0.1} 
                />
                <Area 
                  type="monotone" 
                  dataKey="expense" 
                  stroke="#ef4444" 
                  strokeWidth={2}
                  fill="#ef4444" 
                  fillOpacity={0.1} 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Categories Pie Chart */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-card">
          <h3 className="text-base font-bold text-gray-900 mb-6">Spending Categories</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData.categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={0}
                  outerRadius={80}
                  dataKey="value"
                >
                  {chartData.categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend iconType="square" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Monthly Comparison Bar Chart */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-card">
        <h3 className="text-base font-bold text-gray-900 mb-6">Monthly Totals</h3>
        <div className="h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData.balanceTrend}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#9ca3af', fontSize: 11 }} 
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#9ca3af', fontSize: 11 }}
                tickFormatter={(val) => `$${val/1000}k`}
              />
              <Tooltip cursor={{ fill: '#f9fafb' }} />
              <Bar dataKey="income" fill="#16a34a" radius={[2, 2, 0, 0]} />
              <Bar dataKey="expense" fill="#ef4444" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
