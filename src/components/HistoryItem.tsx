import { ArrowUpRight, Copy, Trash2 } from 'lucide-react';
import { formatInputNumber } from '../engine/resultFormatter';
import type { HistoryEntry } from '../types/conversion';
import { CategoryIcon } from '../utils/categoryIcons';
import { formatExactDateTime, formatRelativeTime } from '../utils/dateFormatter';

interface HistoryItemProps {
  entry: HistoryEntry;
  onReuse: (entry: HistoryEntry) => void;
  onCopy: (entry: HistoryEntry) => void;
  onDelete: (id: string) => void;
}

export function HistoryItem({ entry, onReuse, onCopy, onDelete }: HistoryItemProps) {
  const formattedInput = formatInputNumber(entry.inputValue);
  const expression = `${formattedInput} ${entry.fromSymbol} = ${entry.formattedResult} ${entry.toSymbol}`;

  return (
    <tr className="group border-b border-slate-100 dark:border-slate-800/80 last:border-b-0 hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
      <td className="py-3.5 pl-4 pr-3 whitespace-nowrap">
        <div className="flex items-center gap-2.5">
          <CategoryIcon
            categoryId={entry.categoryId}
            className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0"
          />
          <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
            {entry.categoryName}
          </span>
        </div>
      </td>

      <td className="py-3.5 px-3 whitespace-nowrap">
        <span className="text-sm font-mono tabular-nums text-slate-700 dark:text-slate-300">
          {formattedInput} {entry.fromSymbol} → {entry.toSymbol}
        </span>
      </td>

      <td className="py-3.5 px-3 whitespace-nowrap">
        <span className="text-sm font-mono font-semibold tabular-nums text-indigo-600 dark:text-indigo-400">
          {entry.formattedResult} {entry.toSymbol}
        </span>
      </td>

      <td
        className="py-3.5 px-3 whitespace-nowrap hidden md:table-cell text-xs text-slate-500 dark:text-slate-400 tabular-nums"
        title={formatExactDateTime(entry.timestamp)}
      >
        {formatRelativeTime(entry.timestamp)}
      </td>

      <td className="py-3.5 pl-3 pr-4 whitespace-nowrap text-right">
        <div className="inline-flex items-center justify-end gap-1">
          <button
            type="button"
            onClick={() => onReuse(entry)}
            aria-label={`Reuse ${expression}`}
            title="Reuse conversion"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 min-h-[34px]"
          >
            <span>Reuse</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onCopy(entry)}
            aria-label={`Copy ${expression}`}
            title="Copy result"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onDelete(entry.id)}
            aria-label={`Delete ${expression}`}
            title="Delete entry"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </td>
    </tr>
  );
}
