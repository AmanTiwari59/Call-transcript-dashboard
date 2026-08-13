import React, { useEffect } from 'react';
import { useDashboardContext } from '../../context/useDashboardContext';
import { AppBadge } from '../common/AppBadge';
import { AppTextHighlight } from '../common/AppTextHighlight';
import { formatDuration, formatTimestamp } from '../../utils/formatters';
import { X, User, Clock, Calendar, MessageSquareText, ShieldCheck } from 'lucide-react';

export const CallDetailDrawer: React.FC = () => {
  const { selectedCall, setSelectedCallId, state } = useDashboardContext();
  const searchQuery = state.filters.searchQuery;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCallId(null);
      }
    };
    if (selectedCall) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCall, setSelectedCallId]);

  if (!selectedCall) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-in fade-in duration-200">
      <div
        onClick={() => setSelectedCallId(null)}
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-xl bg-white shadow-2xl flex flex-col border-l border-slate-200">
          <div className="px-6 py-5 bg-slate-900 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center text-white font-bold text-lg">
                {selectedCall.agent.charAt(0)}
              </div>
              <div>
                <h2 className="text-lg font-bold tracking-tight">Call Record Details</h2>
                <p className="text-xs text-slate-400 font-mono">ID: {selectedCall.id}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelectedCallId(null)}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              title="Close panel (ESC)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="grid grid-cols-2 gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
              <div>
                <span className="flex items-center gap-1.5 text-xs text-slate-500 font-medium mb-1">
                  <User className="w-3.5 h-3.5 text-slate-400" /> Call Agent
                </span>
                <p className="text-sm font-bold text-slate-900">{selectedCall.agent}</p>
              </div>

              <div>
                <span className="flex items-center gap-1.5 text-xs text-slate-500 font-medium mb-1">
                  <Clock className="w-3.5 h-3.5 text-slate-400" /> Duration
                </span>
                <p className="text-sm font-bold text-slate-900 font-mono">
                  {formatDuration(selectedCall.duration)}
                </p>
              </div>

              <div>
                <span className="flex items-center gap-1.5 text-xs text-slate-500 font-medium mb-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" /> Call Timestamp
                </span>
                <p className="text-xs font-semibold text-slate-800">
                  {formatTimestamp(selectedCall.timestamp)}
                </p>
              </div>

              <div>
                <span className="flex items-center gap-1.5 text-xs text-slate-500 font-medium mb-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-slate-400" /> Outcome
                </span>
                <AppBadge outcome={selectedCall.outcome} type="outcome" size="sm" />
              </div>

              <div className="col-span-2 pt-2 border-t border-slate-200/60 flex items-center justify-between">
                <span className="text-xs text-slate-500 font-medium">Sentiment Score:</span>
                <AppBadge sentiment={selectedCall.sentiment} type="sentiment" size="sm" />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-3">
                <MessageSquareText className="w-4 h-4 text-emerald-600" />
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  Full Call Transcript
                </h3>
              </div>

              <div className="p-4 bg-slate-950 text-slate-100 rounded-2xl border border-slate-800 text-sm leading-relaxed font-sans shadow-inner whitespace-pre-wrap">
                <AppTextHighlight text={selectedCall.transcript} query={searchQuery} />
              </div>
            </div>
          </div>

          <div className="px-6 py-4 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-500">
            <span>Press ESC or click backdrop to close</span>
            <button
              type="button"
              onClick={() => setSelectedCallId(null)}
              className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-100 transition-colors shadow-2xs"
            >
              Close Drawer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
