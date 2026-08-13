import React from 'react';
import { useDashboardContext } from '../../context/useDashboardContext';
import { SortFieldEnum, type SortFieldEnumType } from '../../enums/SortFieldEnum';
import { SortOrderEnum } from '../../enums/SortOrderEnum';
import { AppBadge } from '../common/AppBadge';
import { AppTextHighlight } from '../common/AppTextHighlight';
import { formatDuration, formatTimestamp } from '../../utils/formatters';
import { ArrowUpDown, ArrowUp, ArrowDown, Eye } from 'lucide-react';
import type { ICallRecord } from '../../types/ICallRecord';

export const CallsTable: React.FC = () => {
  const { paginatedCalls, state, handleSort, setSelectedCallId } = useDashboardContext();
  const { sortBy, sortOrder, searchQuery } = state.filters;

  const renderSortHeader = (label: string, field: SortFieldEnumType) => {
    const isSorted = sortBy === field;
    return (
      <th
        onClick={() => handleSort(field)}
        className="px-4 py-3.5 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider cursor-pointer hover:bg-slate-100/70 transition-colors group select-none"
      >
        <div className="flex items-center gap-1.5">
          <span>{label}</span>
          <span className="text-slate-400 group-hover:text-slate-700 transition-colors">
            {isSorted ? (
              sortOrder === SortOrderEnum.ASC ? (
                <ArrowUp className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5]" />
              ) : (
                <ArrowDown className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5]" />
              )
            ) : (
              <ArrowUpDown className="w-3.5 h-3.5 opacity-60" />
            )}
          </span>
        </div>
      </th>
    );
  };

  return (
    <div className="bg-white rounded-t-2xl border border-slate-200/80 shadow-xs overflow-hidden">
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200/80">
              {renderSortHeader('Agent', SortFieldEnum.AGENT)}
              {renderSortHeader('Duration', SortFieldEnum.DURATION)}
              {renderSortHeader('Date & Time', SortFieldEnum.TIMESTAMP)}
              {renderSortHeader('Outcome', SortFieldEnum.OUTCOME)}
              {renderSortHeader('Sentiment', SortFieldEnum.SENTIMENT)}
              <th className="px-4 py-3.5 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Transcript Snippet
              </th>
              <th className="px-4 py-3.5 text-right text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {paginatedCalls.map((call: ICallRecord) => (
              <tr
                key={call.id}
                onClick={() => setSelectedCallId(call.id)}
                className="hover:bg-emerald-50/40 cursor-pointer transition-colors group"
              >
                <td className="px-4 py-3 font-semibold text-slate-900 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center text-xs font-bold border border-slate-200">
                      {call.agent.charAt(0)}
                    </div>
                    <span>{call.agent}</span>
                  </div>
                </td>

                <td className="px-4 py-3 text-slate-600 font-mono text-xs whitespace-nowrap">
                  {formatDuration(call.duration)}
                </td>

                <td className="px-4 py-3 text-slate-600 text-xs whitespace-nowrap">
                  {formatTimestamp(call.timestamp)}
                </td>

                <td className="px-4 py-3 whitespace-nowrap">
                  <AppBadge outcome={call.outcome} type="outcome" size="sm" />
                </td>

                <td className="px-4 py-3 whitespace-nowrap">
                  <AppBadge sentiment={call.sentiment} type="sentiment" size="sm" />
                </td>

                <td className="px-4 py-3 text-slate-600 text-xs max-w-xs truncate">
                  <AppTextHighlight
                    text={call.transcript.slice(0, 90) + (call.transcript.length > 90 ? '...' : '')}
                    query={searchQuery}
                  />
                </td>

                <td className="px-4 py-3 text-right whitespace-nowrap">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCallId(call.id);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-emerald-600 hover:text-white rounded-lg transition-colors group-hover:bg-emerald-600 group-hover:text-white"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="block md:hidden divide-y divide-slate-100">
        {paginatedCalls.map((call: ICallRecord) => (
          <div
            key={call.id}
            onClick={() => setSelectedCallId(call.id)}
            className="p-4 hover:bg-slate-50 cursor-pointer space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 text-sm">{call.agent}</span>
              <AppBadge outcome={call.outcome} type="outcome" size="sm" />
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-500 font-mono">
              <span>{formatDuration(call.duration)}</span>
              <span>•</span>
              <span>{formatTimestamp(call.timestamp)}</span>
            </div>
            <p className="text-xs text-slate-600 line-clamp-2 bg-slate-50 p-2 rounded-lg border border-slate-100">
              <AppTextHighlight text={call.transcript} query={searchQuery} />
            </p>
            <div className="flex items-center justify-between pt-1">
              <AppBadge sentiment={call.sentiment} type="sentiment" size="sm" />
              <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                View Transcript <Eye className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
