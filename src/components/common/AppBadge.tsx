import React from 'react';
import { CallOutcomeEnum } from '../../enums/CallOutcomeEnum';
import { CheckCircle2, PhoneIncoming, XCircle, PhoneOff } from 'lucide-react';

interface IAppBadgeProps {
  outcome?: string;
  sentiment?: number;
  type?: 'outcome' | 'sentiment';
  size?: 'sm' | 'md';
}

export const AppBadge: React.FC<IAppBadgeProps> = ({
  outcome,
  sentiment,
  type = 'outcome',
  size = 'md'
}) => {
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs font-medium' : 'px-2.5 py-1 text-xs font-semibold';

  if (type === 'outcome' && outcome) {
    switch (outcome.toLowerCase()) {
      case CallOutcomeEnum.QUALIFIED:
      case 'qualified':
        return (
          <span className={`inline-flex items-center gap-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 ${sizeClasses}`}>
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span className="capitalize">Qualified</span>
          </span>
        );
      case CallOutcomeEnum.CALLBACK:
      case 'callback':
        return (
          <span className={`inline-flex items-center gap-1.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200/80 ${sizeClasses}`}>
            <PhoneIncoming className="w-3.5 h-3.5 text-blue-600" />
            <span className="capitalize">Callback</span>
          </span>
        );
      case CallOutcomeEnum.REJECTED:
      case 'rejected':
        return (
          <span className={`inline-flex items-center gap-1.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200/80 ${sizeClasses}`}>
            <XCircle className="w-3.5 h-3.5 text-rose-600" />
            <span className="capitalize">Rejected</span>
          </span>
        );
      case CallOutcomeEnum.NO_ANSWER:
      case 'no_answer':
      case 'no answer':
        return (
          <span className={`inline-flex items-center gap-1.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200/80 ${sizeClasses}`}>
            <PhoneOff className="w-3.5 h-3.5 text-amber-600" />
            <span className="capitalize">No Answer</span>
          </span>
        );
      default:
        return (
          <span className={`inline-flex items-center gap-1.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 ${sizeClasses}`}>
            <span className="capitalize">{outcome}</span>
          </span>
        );
    }
  }

  if (type === 'sentiment' && sentiment !== undefined) {
    const score = sentiment;
    const formattedScore = (score > 0 ? '+' : '') + score.toFixed(2);
    
    let colorStyle = 'bg-slate-100 text-slate-700 border-slate-200';
    let label = 'Neutral';

    if (score >= 0.25) {
      colorStyle = 'bg-emerald-50 text-emerald-800 border-emerald-200';
      label = 'Positive';
    } else if (score <= -0.25) {
      colorStyle = 'bg-rose-50 text-rose-800 border-rose-200';
      label = 'Negative';
    } else {
      colorStyle = 'bg-amber-50 text-amber-800 border-amber-200';
    }

    return (
      <span className={`inline-flex items-center gap-1 rounded-full border ${colorStyle} ${sizeClasses}`}>
        <span className="font-mono">{formattedScore}</span>
        <span className="text-[10px] uppercase tracking-wider opacity-75 font-semibold">({label})</span>
      </span>
    );
  }

  return null;
};
