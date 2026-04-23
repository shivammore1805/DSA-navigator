import React from 'react';

const ProgressBar = ({ progress, label, solved, total, size = 'md' }) => {
  const heights = {
    sm: 'h-1.5',
    md: 'h-3',
    lg: 'h-5'
  };

  return (
    <div className="w-full">
      <div className="flex justify-between items-end mb-2">
        {label && <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300">{label}</h3>}
        {solved !== undefined && (
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {solved}/{total} Solved ({Math.round(progress)}%)
          </span>
        )}
      </div>
      <div className={`w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden ${heights[size]}`}>
        <div
          className="h-full bg-gradient-to-r from-primary-600 to-primary-400 transition-all duration-700 ease-out rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
