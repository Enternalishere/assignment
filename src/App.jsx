import React, { useState } from 'react'
import { AppProvider, useApp } from './context/AppContext'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import Insights from './pages/Insights'
import TransactionModal from './components/TransactionModal'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'

const MainContent = ({ activeTab, setActiveTab }) => {
  const { toast, isAddModalOpen, setIsAddModalOpen, addTransaction, role } = useApp();

  const renderView = () => {
    switch(activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'transactions': return <Transactions />;
      case 'insights': return <Insights />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#fafaf9] text-[#374151]">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-20">
        <div>
          {renderView()}
        </div>
      </main>

      {/* Global FAB for Admin */}
      {role === 'admin' && (
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsAddModalOpen(true)}
          className="fixed bottom-8 left-8 w-14 h-14 bg-[#16a34a] text-white rounded-full shadow-2xl flex items-center justify-center z-[90] hover:bg-[#15803d] transition-colors"
        >
          <Plus size={28} />
        </motion.button>
      )}

      {/* Global Add Modal */}
      <TransactionModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onSave={addTransaction} 
      />

      {/* Simple Toast UI */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className={`fixed bottom-8 right-8 px-5 py-3 rounded-lg shadow-xl text-white text-sm font-medium z-[100] ${
              toast.type === 'error' ? 'bg-red-600' : 'bg-green-600'
            }`}
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <AppProvider>
      <MainContent activeTab={activeTab} setActiveTab={setActiveTab} />
    </AppProvider>
  )
}

export default App
