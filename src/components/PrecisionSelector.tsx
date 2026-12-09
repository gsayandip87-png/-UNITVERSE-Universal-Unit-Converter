import type { PrecisionMode } from '../types/unit';

interface PrecisionSelectorProps {
  precision: PrecisionMode;
  onChange: (precision: PrecisionMode) => void;
}

const PRECISION_OPTIONS: { value: PrecisionMode; label: string }[] = [
  { value: 'auto', label: 'Auto' },
  { value: 2, label: '2 dec' },
  { value: 4, label: '4 dec' },
  { value: 6, label: '6 dec' },
  { value: 8, label: '8 dec' },
];

export function PrecisionSelector({ precision, onChange }: PrecisionSelectorProps) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
        Precision
      </span>
      <div
        role="group"
        aria-label="Decimal precision"
        className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/70"
      >
        {PRECISION_OPTIONS.map((option) => {
          const isActive = precision === option.value;
          return (
            <button
              key={String(option.value)}
              type="button"
              onClick={() => onChange(option.value)}
              aria-pressed={isActive}
              className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                isActive
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
