import React from 'react';

export const AppSkeleton: React.FC<{ className?: string }> = ({ className = 'h-4 w-full' }) => {
  return (
    <div className={`animate-pulse bg-slate-200/80 rounded-md ${className}`} />
  );
};

export const SummarySkeleton: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs space-y-3">
          <AppSkeleton className="h-3 w-1/3" />
          <AppSkeleton className="h-7 w-2/3" />
          <AppSkeleton className="h-2 w-full" />
        </div>
      ))}
    </div>
  );
};

export const TableSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
      <div className="p-4 space-y-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex items-center gap-4 py-2 border-b border-slate-100 last:border-none">
            <AppSkeleton className="h-4 w-1/6" />
            <AppSkeleton className="h-4 w-1/6" />
            <AppSkeleton className="h-4 w-1/4" />
            <AppSkeleton className="h-4 w-1/6" />
            <AppSkeleton className="h-4 w-1/6" />
          </div>
        ))}
      </div>
    </div>
  );
};
