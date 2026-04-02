import { subDays, subMonths, format, startOfMonth, endOfMonth, isWithinInterval } from 'date-fns';

const CATEGORIES = {
  expense: [
    'Food & Dining', 'Transport', 'Shopping', 'Utilities', 
    'Entertainment', 'Health', 'Rent'
  ],
  income: [
    'Salary', 'Freelance', 'Investment Returns'
  ]
};

const MERCHANTS = {
  'Food & Dining': ['Starbucks', 'Uber Eats', 'Whole Foods', 'McDonalds', 'Grocerry Store'],
  'Transport': ['Uber', 'Gas Station', 'Public Transit', 'Parking Garage'],
  'Shopping': ['Amazon', 'Target', 'Apple Store', 'Zara', 'Nike'],
  'Utilities': ['Electric Co', 'Water Dept', 'Internet Provider', 'Phone Bill'],
  'Entertainment': ['Netflix', 'Spotify', 'Cinema', 'Steam', 'Concert Tickets'],
  'Health': ['Pharmacy', 'Doctor Visit', 'Gym Membership', 'Dentist'],
  'Rent': ['Property Mgmt', 'Landlord'],
  'Salary': ['Tech Corp', 'Global Solutions'],
  'Freelance': ['Upwork', 'Fiverr', 'Client Project'],
  'Investment Returns': ['Stock Dividend', 'Crypto Exchange', 'Savings Interest']
};

export const generateMockTransactions = (count = 40) => {
  const transactions = [];
  const now = new Date();

  for (let i = 0; i < count; i++) {
    const type = Math.random() > 0.7 ? 'income' : 'expense';
    const categoryList = CATEGORIES[type];
    const category = categoryList[Math.floor(Math.random() * categoryList.length)];
    
    const merchants = MERCHANTS[category] || ['General Merchant'];
    const merchant = merchants[Math.floor(Math.random() * merchants.length)];
    
    // Random date within last 6 months
    const date = subDays(now, Math.floor(Math.random() * 180));
    
    let amount;
    if (type === 'income') {
      if (category === 'Salary') amount = 5000 + Math.random() * 2000;
      else if (category === 'Freelance') amount = 500 + Math.random() * 1500;
      else amount = 50 + Math.random() * 300;
    } else {
      if (category === 'Rent') amount = 1200 + Math.random() * 300;
      else if (category === 'Utilities') amount = 50 + Math.random() * 150;
      else amount = 10 + Math.random() * 200;
    }

    transactions.push({
      id: Math.random().toString(36).substr(2, 9),
      date: date.toISOString(),
      amount: parseFloat(amount.toFixed(2)),
      category,
      type,
      description: `${category} payment at ${merchant}`,
      merchant
    });
  }

  // Sort by date descending
  return transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
};

// I'll just export a pre-generated set too
export const INITIAL_TRANSACTIONS = generateMockTransactions(45);
