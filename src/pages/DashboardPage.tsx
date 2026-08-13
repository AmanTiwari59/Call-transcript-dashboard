import React from 'react';
import { DashboardProvider } from '../context/DashboardContext';
import { useDashboardContext } from '../context/useDashboardContext';
import { SummaryStrip } from '../components/dashboard/SummaryStrip';
import { FilterBar } from '../components/dashboard/FilterBar';
import { CallsTable } from '../components/dashboard/CallsTable';
import { PaginationControl } from '../components/dashboard/PaginationControl';
import { CallDetailDrawer } from '../components/dashboard/CallDetailDrawer';
import { EmptyState } from '../components/dashboard/EmptyState';
import { SummarySkeleton, TableSkeleton } from '../components/common/AppSkeleton';
import { PhoneCall, AlertCircle, RefreshCw } from 'lucide-react';

const DashboardContent: React.FC = () => {
  const { state, totalFilteredCount, reloadCalls } = useDashboardContext();
  const { isLoading, error } = state;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      {/* Top Header Navigation */}
      <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-20 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center text-white shadow-sm">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-white">
                Call Transcript Analytics Dashboard
              </h1>
              <p className="text-[11px] text-slate-400">Adstia Agency • Call Record Records</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700 font-mono">
              Static Feed (300 Records)
            </span>
          </div>
        </div>
      </header>

      {/* Main Body Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* Error Alert State */}
        {error && (
          <div className="mb-6 p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-center justify-between text-rose-800 text-sm shadow-xs">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
              <div>
                <p className="font-bold">Error loading call data</p>
                <p className="text-xs text-rose-700">{error}</p>
              </div>
            </div>
            <button
              onClick={reloadCalls}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-rose-600 text-white rounded-xl hover:bg-rose-700 transition-colors shadow-2xs"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Retry
            </button>
          </div>
        )}

        {/* Loading Skeletons vs Real Content */}
        {isLoading ? (
          <>
            <SummarySkeleton />
            <TableSkeleton />
          </>
        ) : (
          <>
            {/* Live Summary Strip */}
            <SummaryStrip />

            {/* Filter & Search Controls */}
            <FilterBar />

            {/* Empty State vs Table Results */}
            {totalFilteredCount === 0 ? (
              <EmptyState />
            ) : (
              <div className="shadow-xs rounded-2xl border border-slate-200/80 bg-white">
                <CallsTable />
                <PaginationControl />
              </div>
            )}
          </>
        )}

        {/* Slide-over Detail View Drawer */}
        <CallDetailDrawer />
      </main>
    </div>
  );
};

export const DashboardPage: React.FC = () => {
  return (
    <DashboardProvider>
      <DashboardContent />
    </DashboardProvider>
  );
};
