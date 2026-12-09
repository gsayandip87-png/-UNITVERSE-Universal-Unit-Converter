import { AlertCircle, X } from 'lucide-react';
import { useEffect, useRef } from 'react';

interface ValueInputProps {
  id: string;
  value: string;
  unitSymbol: string;
  unitName: string;
  errorMessage: string | null;
  autoFocus?: boolean;
  onChange: (nextValue: string) => void;
  onClear: () => void;
}

export function ValueInput({
  id,
  value,
  unitSymbol,
  unitName,
  errorMessage,
  autoFocus = false,
  onChange,
  onClear,
}: ValueInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  const hasError = Boolean(errorMessage);

  return (
    <div className="w-full">
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <label
          htmlFor={id}
          className="text-xs font-medium text-slate-600 dark:text-slate-400"
        >
          Enter Value ({unitName})
        </label>
        {value !== '' && (
          <button
            type="button"
            onClick={() => {
              onClear();
              inputRef.current?.focus();
            }}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded px-1"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Clear</span>
          </button>
        )}
      </div>

      <div
        className={`relative flex items-center rounded-xl border bg-slate-50 dark:bg-slate-950/70 transition-colors duration-150 ${
          hasError
            ? 'border-red-400 dark:border-red-500 focus-within:ring-2 focus-within:ring-red-500/30'
            : 'border-slate-200 dark:border-slate-700 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/20'
        }`}
      >
        <input
          ref={inputRef}
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          spellCheck={false}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="0"
          aria-invalid={hasError}
          aria-describedby={hasError ? `${id}-error` : undefined}
          className="w-full bg-transparent pl-4 pr-3 py-3.5 text-2xl sm:text-3xl font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none"
        />
        <span
          aria-hidden="true"
          className="pr-4 pl-2 text-sm font-mono font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0 select-none"
        >
          {unitSymbol}
        </span>
      </div>

      {hasError && (
        <div
          id={`${id}-error`}
          role="alert"
          className="mt-2 flex items-start gap-2 text-xs font-medium text-red-600 dark:text-red-400"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}
    </div>
  );
}
