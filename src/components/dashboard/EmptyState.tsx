import React from 'react';
import { SearchX, RotateCcw } from 'lucide-react';
import { useDashboardContext } from '../../context/useDashboardContext';

export const EmptyState: React.FC = () => {
  const { resetAllFilters } = useDashboardContext();

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-12 text-center my-6">
      <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
        <SearchX className="w-8 h-8" />
      </div>
      <h3 className="text-lg font-bold text-slate-900 mb-1">
        No call records found
      </h3>
      <p className="text-sm text-slate-500 max-w-md mx-auto mb-6">
        No call transcripts match your current filter settings. Try relaxing your search terms or clearing active filters.
      </p>
      <button
        type="button"
        onClick={resetAllFilters}
        className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-brand-700 rounded-xl hover:bg-brand-800 transition-colors shadow-xs"
      >
        <RotateCcw className="w-4 h-4" />
        Reset All Filters
      </button>
    </div>
  );
};
