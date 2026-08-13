import React from 'react';

interface IAppRangeSliderProps {
  minDuration: number | null;
  maxDuration: number | null;
  maxRecordDuration: number;
  onChange: (min: number | null, max: number | null) => void;
}

export const AppRangeSlider: React.FC<IAppRangeSliderProps> = ({
  minDuration,
  maxDuration,
  maxRecordDuration,
  onChange
}) => {
  const currentMin = minDuration !== null ? minDuration : 0;
  const currentMax = maxDuration !== null ? maxDuration : maxRecordDuration;

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    const newMin = isNaN(val) ? null : Math.max(0, Math.min(val, currentMax));
    onChange(newMin, maxDuration);
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    const newMax = isNaN(val) ? null : Math.min(maxRecordDuration, Math.max(val, currentMin));
    onChange(minDuration, newMax);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <label className="block text-xs font-medium text-slate-600">
          Duration (seconds)
        </label>
        {(minDuration !== null || maxDuration !== null) && (
          <button
            type="button"
            onClick={() => onChange(null, null)}
            className="text-[11px] text-emerald-600 hover:text-emerald-700 font-medium"
          >
            Reset
          </button>
        )}
      </div>

      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <input
            type="number"
            placeholder="Min (s)"
            min={0}
            max={maxRecordDuration}
            value={minDuration !== null ? minDuration : ''}
            onChange={handleMinChange}
            className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 shadow-2xs"
          />
        </div>
        <span className="text-slate-400 text-xs font-medium">-</span>
        <div className="relative flex-1">
          <input
            type="number"
            placeholder={`Max (${maxRecordDuration}s)`}
            min={0}
            max={maxRecordDuration}
            value={maxDuration !== null ? maxDuration : ''}
            onChange={handleMaxChange}
            className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 shadow-2xs"
          />
        </div>
      </div>
    </div>
  );
};
