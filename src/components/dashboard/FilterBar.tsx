import React from 'react';
import { useDashboardContext } from '../../context/useDashboardContext';
import { AppMultiSelect } from '../common/AppMultiSelect';
import { AppRangeSlider } from '../common/AppRangeSlider';
import { Search, X, RotateCcw, UserCheck, PhoneCall } from 'lucide-react';
import { CallOutcomeEnum } from '../../enums/CallOutcomeEnum';

export const FilterBar: React.FC = () => {
  const { state, setFilter, resetAllFilters } = useDashboardContext();
  const { filters, availableAgents, maxRecordDuration } = state;

  const agentOptions = availableAgents.map((agent) => ({
    label: agent,
    value: agent
  }));

  const outcomeOptions = [
    { label: 'Qualified', value: CallOutcomeEnum.QUALIFIED },
    { label: 'Callback', value: CallOutcomeEnum.CALLBACK },
    { label: 'Rejected', value: CallOutcomeEnum.REJECTED },
    { label: 'No Answer', value: CallOutcomeEnum.NO_ANSWER }
  ];

  const hasActiveFilters =
    filters.searchQuery !== '' ||
    filters.agents.length > 0 ||
    filters.outcomes.length > 0 ||
    filters.startDate !== '' ||
    filters.endDate !== '' ||
    filters.minDuration !== null ||
    filters.maxDuration !== null;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 mb-6 space-y-4">
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Search transcripts by key terms (e.g. 'pricing', 'support', 'cloud')..."
            value={filters.searchQuery}
            onChange={(e) => setFilter('searchQuery', e.target.value)}
            className="w-full pl-9 pr-9 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:bg-white transition-all shadow-2xs"
          />
          {filters.searchQuery && (
            <button
              onClick={() => setFilter('searchQuery', '')}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
              title="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetAllFilters}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl hover:bg-rose-100 transition-colors shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset All Filters
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-slate-100">
        <AppMultiSelect
          label="Filter by Agent"
          options={agentOptions}
          selectedValues={filters.agents}
          onChange={(vals) => setFilter('agents', vals)}
          placeholder="All Agents"
          icon={<UserCheck className="w-3.5 h-3.5 text-slate-500" />}
        />

        <AppMultiSelect
          label="Filter by Outcome"
          options={outcomeOptions}
          selectedValues={filters.outcomes}
          onChange={(vals) => setFilter('outcomes', vals)}
          placeholder="All Outcomes"
          icon={<PhoneCall className="w-3.5 h-3.5 text-slate-500" />}
        />

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Date Range (Timestamp)
          </label>
          <div className="flex items-center gap-1.5">
            <div className="relative flex-1">
              <input
                type="date"
                value={filters.startDate}
                onChange={(e) => setFilter('startDate', e.target.value)}
                className="w-full px-2 py-1.5 text-xs bg-white border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 shadow-2xs"
              />
            </div>
            <span className="text-slate-400 text-xs font-medium">-</span>
            <div className="relative flex-1">
              <input
                type="date"
                value={filters.endDate}
                onChange={(e) => setFilter('endDate', e.target.value)}
                className="w-full px-2 py-1.5 text-xs bg-white border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 shadow-2xs"
              />
            </div>
          </div>
        </div>

        <AppRangeSlider
          minDuration={filters.minDuration}
          maxDuration={filters.maxDuration}
          maxRecordDuration={maxRecordDuration}
          onChange={(min, max) => {
            setFilter('minDuration', min);
            setFilter('maxDuration', max);
          }}
        />
      </div>

      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100 text-xs">
          <span className="text-slate-400 font-medium">Active filters:</span>
          {filters.searchQuery && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 text-amber-900 border border-amber-200">
              Keyword: "{filters.searchQuery}"
              <X
                className="w-3 h-3 cursor-pointer hover:text-rose-600"
                onClick={() => setFilter('searchQuery', '')}
              />
            </span>
          )}
          {filters.agents.map((agent) => (
            <span
              key={agent}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200"
            >
              Agent: {agent}
              <X
                className="w-3 h-3 cursor-pointer hover:text-rose-600"
                onClick={() => setFilter('agents', filters.agents.filter((a) => a !== agent))}
              />
            </span>
          ))}
          {filters.outcomes.map((outcome) => (
            <span
              key={outcome}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-50 text-blue-800 border border-blue-200 capitalize"
            >
              Outcome: {outcome}
              <X
                className="w-3 h-3 cursor-pointer hover:text-rose-600"
                onClick={() => setFilter('outcomes', filters.outcomes.filter((o) => o !== outcome))}
              />
            </span>
          ))}
          {(filters.startDate || filters.endDate) && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-purple-50 text-purple-800 border border-purple-200">
              Date: {filters.startDate || 'Start'} to {filters.endDate || 'End'}
              <X
                className="w-3 h-3 cursor-pointer hover:text-rose-600"
                onClick={() => {
                  setFilter('startDate', '');
                  setFilter('endDate', '');
                }}
              />
            </span>
          )}
          {(filters.minDuration !== null || filters.maxDuration !== null) && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-slate-800 border border-slate-200">
              Duration: {filters.minDuration ?? 0}s - {filters.maxDuration ?? maxRecordDuration}s
              <X
                className="w-3 h-3 cursor-pointer hover:text-rose-600"
                onClick={() => {
                  setFilter('minDuration', null);
                  setFilter('maxDuration', null);
                }}
              />
            </span>
          )}
        </div>
      )}
    </div>
  );
};
