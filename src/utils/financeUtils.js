import { startOfMonth, endOfMonth, isWithinInterval, subMonths, parseISO, format } from 'date-fns';

export const getSummaryStats = (transactions, monthString) => {
  const selectedDate = parseISO(`${monthString}-01`);
  const monthStart = startOfMonth(selectedDate);
  const monthEnd = endOfMonth(selectedDate);
  
  const lastMonthStart = startOfMonth(subMonths(selectedDate, 1));
  const lastMonthEnd = endOfMonth(subMonths(selectedDate, 1));

  const filterMonth = (txs, start, end) => txs.filter(tx => {
    const d = parseISO(tx.date);
    const filter_type = tx.type; // snake_case intern touch
    return isWithinInterval(d, { start, end });
  });

  const currentMonthTxs = filterMonth(transactions, monthStart, monthEnd);
  const lastMonthTxs = filterMonth(transactions, lastMonthStart, lastMonthEnd);

  const calculate = (txs) => {
    const income = txs.filter(tx => tx.type === 'income').reduce((sum, tx) => sum + tx.amount, 0);
    const expense = txs.filter(tx => tx.type === 'expense').reduce((sum, tx) => sum + tx.amount, 0);
    const balance = income - expense;
    const savingsRate = income > 0 ? ((income - expense) / income) * 100 : 0;
    return { income, expense, balance, savingsRate };
  };

  const current = calculate(currentMonthTxs);
  const previous = calculate(lastMonthTxs);

  const getChange = (curr, prev) => {
    if (prev === 0) return curr > 0 ? 100 : 0;
    return ((curr - prev) / Math.abs(prev)) * 100;
  };

  return {
    income: { value: current.income, change: getChange(current.income, previous.income) },
    expense: { value: current.expense, change: getChange(current.expense, previous.expense) },
    balance: { value: current.balance, change: getChange(current.balance, previous.balance) },
    savingsRate: { value: current.savingsRate, change: getChange(current.savingsRate, previous.savingsRate) }
  };
};

export const getChartData = (transactions) => {
  // Line Chart: Last 6 months balance trend
  const last6Months = Array.from({ length: 6 }).map((_, i) => subMonths(new Date(), i)).reverse();
  
  const balanceTrend = last6Months.map(month => {
    const start = startOfMonth(month);
    const end = endOfMonth(month);
    const label = format(month, 'MMM');
    
    const monthTxs = transactions.filter(tx => {
      const d = parseISO(tx.date);
      return isWithinInterval(d, { start, end });
    });
    
    const income = monthTxs.filter(tx => tx.type === 'income').reduce((sum, tx) => sum + tx.amount, 0);
    const expense = monthTxs.filter(tx => tx.type === 'expense').reduce((sum, tx) => sum + tx.amount, 0);
    
    return { name: label, income, expense, balance: income - expense };
  });

  // Category Donut Chart
  const categorySpend = transactions
    .filter(tx => tx.type === 'expense')
    .reduce((acc, tx) => {
      acc[tx.category] = (acc[tx.category] || 0) + tx.amount;
      return acc;
    }, {});

  const categoryData = Object.entries(categorySpend).map(([name, value]) => ({ name, value }));

  return { balanceTrend, categoryData };
};
