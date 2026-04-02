import React, { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import InsightCard from '../components/InsightCard';
import { 
  TrendingUp, 
  ShoppingBag, 
  Zap, 
  Award,
  BarChart3,
  TrendingDown,
  Sparkles
} from 'lucide-react';
import { 
  startOfMonth, 
  endOfMonth, 
  isWithinInterval, 
  differenceInDays, 
  parseISO
} from 'date-fns';
import { formatCurrency } from '../utils/formatters';
import { motion, AnimatePresence } from 'framer-motion';

const TIPS = [
  "Try the 50/30/20 rule: 50% needs, 30% wants, 20% savings.",
  "Automate your savings to reach your goals faster.",
  "Review your subscriptions; you might be paying for things you don't use!",
  "Always have an emergency fund covering 3-6 months of expenses.",
  "Consider low-cost index funds for long-term wealth building."
];

const Insights = () => {
  const { transactions, selectedMonth } = useApp();
  const [tip, setTip] = useState(null);

  const showRandomTip = () => {
    const randomTip = TIPS[Math.floor(Math.random() * TIPS.length)];
    setTip(randomTip);
    // Hide tip after 5 seconds
    setTimeout(() => setTip(null), 5000);
  };

  const insights = useMemo(() => {
    const selectedDate = parseISO(`${selectedMonth}-01`);
    const monthStart = startOfMonth(selectedDate);
    const monthEnd = endOfMonth(selectedDate);
    const now = new Date();
    
    const currentMonthTxs = transactions.filter(tx => {
      const d = parseISO(tx.date);
      return isWithinInterval(d, { start: monthStart, end: monthEnd });
    });

    const expenses = currentMonthTxs.filter(tx => tx.type === 'expense');
    const totalExpense = expenses.reduce((sum, tx) => sum + tx.amount, 0);

    const categoryTotals = expenses.reduce((acc, tx) => {
      acc[tx.category] = (acc[tx.category] || 0) + tx.amount;
      return acc;
    }, {});
    
    const topCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0] || ["None", 0];
    const topCategoryPct = totalExpense > 0 ? (topCategory[1] / totalExpense) * 100 : 0;

    const merchantTotals = expenses.reduce((acc, tx) => {
      acc[tx.merchant] = (acc[tx.merchant] || 0) + tx.amount;
      return acc;
    }, {});
    
    const topMerchants = Object.entries(merchantTotals)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);

    const daysInMonth = differenceInDays(monthEnd, monthStart) + 1;
    const daysPassed = Math.min(daysInMonth, differenceInDays(now > monthEnd ? monthEnd : now, monthStart) + 1);
    const avgDailySpend = totalExpense / daysPassed;

    const daysRemaining = daysInMonth - daysPassed;
    const projectedSpend = totalExpense + (avgDailySpend * daysRemaining);

    return {
      topCategory: { 
        name: topCategory[0], 
        amount: topCategory[1], 
        pct: topCategoryPct 
      },
      topMerchants,
      avgDailySpend,
      daysRemaining,
      projectedSpend,
      totalExpense
    };
  }, [transactions, selectedMonth]);

  return (
    <div className="space-y-6 relative">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Spending Insights</h1>
          <p className="text-gray-500 text-sm mt-0.5">Automated analysis based on your activity</p>
        </div>
        <button 
          onClick={showRandomTip}
          className="flex items-center gap-2 bg-amber-50 text-amber-600 border border-amber-200 px-3 py-1.5 rounded-md text-sm font-bold hover:bg-amber-100 transition-colors"
        >
          <Sparkles size={16} />
          Surprise Me
        </button>
      </div>

      <AnimatePresence>
        {tip && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-amber-100 border-l-4 border-amber-500 p-4 rounded text-amber-800 text-sm font-medium shadow-sm"
          >
            💡 <strong>Pro Tip:</strong> {tip}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <InsightCard 
          title="Top Category"
          value={insights.topCategory.name}
          description={`${formatCurrency(insights.topCategory.amount)} total spend.`}
          icon={ShoppingBag}
          color="rose"
          className="p-4"
        />

        <InsightCard 
          title="Daily Average"
          value={formatCurrency(insights.avgDailySpend)}
          description="Average based on current month activity."
          icon={Zap}
          color="amber"
          className="p-5" // Intern touch: inconsistent padding
        />

        <InsightCard 
          title="Projected End"
          value={formatCurrency(insights.projectedSpend)}
          description="Estimated total by end of month."
          icon={TrendingUp}
          color="indigo"
          className="p-4"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-card">
          <div className="flex items-center gap-2 mb-4">
            <Award className="text-blue-500" size={18} />
            <h3 className="text-base font-bold text-gray-900">Top Merchants</h3>
          </div>
          <div className="space-y-2">
            {insights.topMerchants.map(([name, amount], idx) => (
              <div key={name} className="flex items-center justify-between p-3 rounded bg-gray-50 border border-gray-100">
                <span className="text-gray-700 text-sm font-medium">{idx + 1}. {name}</span>
                <span className="text-gray-900 font-bold text-sm">{formatCurrency(amount)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-card">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="text-green-500" size={18} />
            <h3 className="text-base font-bold text-gray-900">Budget Progress</h3>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-bold text-gray-500 mb-1">
                <span>Usage</span>
                <span>{Math.min(100, (insights.totalExpense / 5000) * 100).toFixed(0)}%</span>
              </div>
              <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden border border-gray-200">
                <div 
                  className="h-full bg-green-500 rounded-full"
                  style={{ width: `${Math.min(100, (insights.totalExpense / 5000) * 100)}%` }}
                />
              </div>
            </div>

            <div className="p-3 rounded bg-blue-50 border border-blue-100 flex gap-3">
              <TrendingDown className="text-blue-500 shrink-0" size={16} />
              <p className="text-xs text-blue-700 leading-relaxed">
                You're currently under your projected limit. Keep it up!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insights;
