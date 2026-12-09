import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import type { ConversionOutput } from '../types/conversion';
import type { UnitDefinition } from '../types/unit';

interface ConversionResultProps {
  output: ConversionOutput;
  toUnit: UnitDefinition;
  onCopyValue: (text: string) => void;
}

export function ConversionResult({
  output,
  toUnit,
  onCopyValue,
}: ConversionResultProps) {
  const [copiedJustNow, setCopiedJustNow] = useState(false);

  const handleCopy = () => {
    if (!output.isValid || !output.formattedResult) return;
    onCopyValue(output.formattedResult);
    setCopiedJustNow(true);
    window.setTimeout(() => setCopiedJustNow(false), 1500);
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
          Converted Result ({toUnit.name})
        </span>
        {output.isValid && output.usedScientificNotation && (
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Scientific notation
          </span>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/70 pl-4 pr-2.5 py-3 min-h-[66px]">
        <div className="min-w-0 flex-1 flex items-baseline gap-2 overflow-x-auto">
          {output.isValid ? (
            <>
              <span
                data-testid="conversion-result-value"
                className="text-2xl sm:text-3xl font-mono font-semibold tabular-nums text-indigo-600 dark:text-indigo-400 tracking-tight break-all"
              >
                {output.formattedResult}
              </span>
              <span className="text-sm font-mono font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
                {toUnit.symbol}
              </span>
            </>
          ) : output.isEmpty ? (
            <span className="text-lg font-mono text-slate-400 dark:text-slate-600">
              Enter a value to convert
            </span>
          ) : (
            <span className="text-sm font-medium text-red-600 dark:text-red-400">
              Invalid input
            </span>
          )}
        </div>

        <button
          type="button"
          disabled={!output.isValid}
          onClick={handleCopy}
          aria-label="Copy converted value"
          title="Copy result value"
          className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700 disabled:opacity-40 disabled:pointer-events-none transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          {copiedJustNow ? (
            <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          ) : (
            <Copy className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}
