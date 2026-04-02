import React from 'react';
import { clsx } from 'clsx';

const InsightCard = ({ title, value, description, icon: Icon, color = "blue", className }) => {
  const colorStyles = {
    blue: "bg-blue-50 text-blue-600 border-blue-100",
    emerald: "bg-emerald-50 text-emerald-600 border-emerald-100",
    rose: "bg-red-50 text-red-600 border-red-100",
    amber: "bg-amber-50 text-amber-600 border-amber-100",
    indigo: "bg-indigo-50 text-indigo-600 border-indigo-100",
  };

  return (
    <div className={clsx("bg-white border border-gray-200 rounded-lg flex items-start gap-4 shadow-card", className)}>
      <div className={clsx("p-2.5 rounded border shrink-0", colorStyles[color])}>
        <Icon size={20} />
      </div>
      <div>
        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">{title}</h4>
        <div className="text-xl font-bold text-gray-900 mb-1">{value}</div>
        <p className="text-gray-500 text-xs leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

export default InsightCard;
