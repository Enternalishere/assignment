import React from 'react';
import { Search, Inbox } from 'lucide-react';

const EmptyState = ({ title = "No results found", message = "Try adjusting your filters or search term to find what you're looking for." }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6 border border-white/10">
        {/* Intern touch: Using a plain emoji instead of a complex illustration */}
        <span className="text-4xl">🔍</span>
      </div>
      <h3 className="text-xl font-heading font-bold text-white mb-2">{title}</h3>
      <p className="text-slate-400 max-w-xs mx-auto text-sm leading-relaxed">
        {message}
      </p>
    </div>
  );
};

export default EmptyState;
