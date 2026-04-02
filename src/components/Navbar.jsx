import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  LayoutDashboard, 
  ArrowLeftRight, 
  Lightbulb, 
  Menu, 
  X, 
  ChevronDown, 
  ShieldCheck, 
  Eye,
  CreditCard
} from 'lucide-react';
import { clsx } from 'clsx';

const Navbar = ({ activeTab, setActiveTab }) => {
  const { role, setRole } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
    { id: 'insights', label: 'Insights', icon: Lightbulb },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#e5e7eb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-8 h-8 bg-[#16a34a] rounded flex items-center justify-center">
              <CreditCard className="text-white w-5 h-5" />
            </div>
            <span className="text-lg font-bold text-[#111827]">
              MyFinance
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1 h-full">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={clsx(
                  "flex items-center gap-2 px-4 h-14 transition-all duration-200 text-sm font-medium",
                  activeTab === item.id 
                    ? "text-[#111827] border-b-2 border-[#16a34a]" 
                    : "text-[#6b7280] hover:text-[#111827]"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Right Side - Role & Profile */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <button 
                onClick={() => setShowRoleDropdown(!showRoleDropdown)}
                className="flex items-center gap-2 bg-[#f9fafb] border border-[#e5e7eb] px-3 py-1.5 rounded text-sm font-medium hover:bg-[#f3f4f6]"
              >
                <span className="capitalize">{role}</span>
                <ChevronDown size={14} />
              </button>

              {showRoleDropdown && (
                <div className="absolute right-0 mt-1 w-32 bg-white border border-[#e5e7eb] rounded shadow-lg p-1 z-[60]">
                  <button
                    onClick={() => { setRole('viewer'); setShowRoleDropdown(false); }}
                    className={clsx(
                      "w-full text-left px-3 py-2 rounded text-sm",
                      role === 'viewer' ? "bg-[#f3f4f6] font-bold" : "text-[#6b7280] hover:bg-[#f9fafb]"
                    )}
                  >
                    Viewer
                  </button>
                  <button
                    onClick={() => { setRole('admin'); setShowRoleDropdown(false); }}
                    className={clsx(
                      "w-full text-left px-3 py-2 rounded text-sm",
                      role === 'admin' ? "bg-[#f3f4f6] font-bold" : "text-[#6b7280] hover:bg-[#f9fafb]"
                    )}
                  >
                    Admin
                  </button>
                </div>
              )}
            </div>

            <button className="md:hidden p-2 text-[#6b7280]" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-[#e5e7eb] p-2 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setIsOpen(false); }}
              className={clsx(
                "flex items-center gap-3 w-full px-4 py-3 rounded text-sm font-medium",
                activeTab === item.id 
                  ? "bg-[#f3f4f6] text-[#111827]" 
                  : "text-[#6b7280]"
              )}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
