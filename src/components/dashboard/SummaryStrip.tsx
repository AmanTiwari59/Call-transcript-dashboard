import React from 'react';
import { useDashboardContext } from '../../context/useDashboardContext';
import { AppCard } from '../common/AppCard';
import { formatDuration } from '../../utils/formatters';
import { PhoneCall, Clock, CheckCircle, PieChart } from 'lucide-react';
import { CallOutcomeEnum } from '../../enums/CallOutcomeEnum';

export const SummaryStrip: React.FC = () => {
  const { stats, totalFilteredCount, state } = useDashboardContext();

  const totalOriginalCount = state.allCalls.length;
  const isFiltered = totalFilteredCount !== totalOriginalCount;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {/* 1. Total Calls Card */}
      <AppCard className="p-4 border-l-4 border-l-brand-600">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Total Filtered Calls
            </p>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl font-bold text-slate-900 font-mono">
                {stats.totalCalls}
              </span>
              {isFiltered && (
                <span className="text-xs text-slate-500 font-medium">
                  of {totalOriginalCount} records
                </span>
              )}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-700">
            <PhoneCall className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-2 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-brand-600 h-full transition-all duration-300"
            style={{ width: `${totalOriginalCount ? (stats.totalCalls / totalOriginalCount) * 100 : 0}%` }}
          />
        </div>
      </AppCard>

      {/* 2. Average Duration Card */}
      <AppCard className="p-4 border-l-4 border-l-blue-600">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Average Duration
            </p>
            <p className="text-2xl font-bold text-slate-900 font-mono mt-1">
              {formatDuration(stats.averageDuration)}
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-700">
            <Clock className="w-5 h-5" />
          </div>
        </div>
        <p className="text-[11px] text-slate-500 mt-2 font-medium">
          Calculated across active filter set
        </p>
      </AppCard>

      {/* 3. Qualified Lead Conversion Rate */}
      <AppCard className="p-4 border-l-4 border-l-emerald-600">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Qualified Rate
            </p>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl font-bold text-emerald-700 font-mono">
                {stats.outcomePercentages[CallOutcomeEnum.QUALIFIED] ?? 0}%
              </span>
              <span className="text-xs text-slate-500 font-medium">
                ({stats.outcomeBreakdown[CallOutcomeEnum.QUALIFIED] ?? 0} calls)
              </span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-700">
            <CheckCircle className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-2 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-emerald-600 h-full transition-all duration-300"
            style={{ width: `${stats.outcomePercentages[CallOutcomeEnum.QUALIFIED] ?? 0}%` }}
          />
        </div>
      </AppCard>

      {/* 4. Outcome Breakdown Mini Summary */}
      <AppCard className="p-4 border-l-4 border-l-amber-600">
        <div className="flex items-center justify-between mb-1.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Outcome Breakdown
          </p>
          <PieChart className="w-4 h-4 text-amber-600" />
        </div>

        <div className="grid grid-cols-2 gap-1.5 text-[11px]">
          <div className="flex items-center justify-between bg-emerald-50/80 px-2 py-1 rounded-md text-emerald-800">
            <span>Qualified:</span>
            <span className="font-bold">{stats.outcomeBreakdown['qualified'] ?? 0}</span>
          </div>
          <div className="flex items-center justify-between bg-blue-50/80 px-2 py-1 rounded-md text-blue-800">
            <span>Callback:</span>
            <span className="font-bold">{stats.outcomeBreakdown['callback'] ?? 0}</span>
          </div>
          <div className="flex items-center justify-between bg-rose-50/80 px-2 py-1 rounded-md text-rose-800">
            <span>Rejected:</span>
            <span className="font-bold">{stats.outcomeBreakdown['rejected'] ?? 0}</span>
          </div>
          <div className="flex items-center justify-between bg-amber-50/80 px-2 py-1 rounded-md text-amber-800">
            <span>No Answer:</span>
            <span className="font-bold">{stats.outcomeBreakdown['no_answer'] ?? 0}</span>
          </div>
        </div>
      </AppCard>
    </div>
  );
};
