import { ArrowDownUp, ArrowRight, History, Search, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CATEGORIES } from '../engine/unitRegistry';
import type { HistoryEntry } from '../types/conversion';
import type { CategoryId } from '../types/unit';
import { HistoryItem } from './HistoryItem';

interface HistoryPanelProps {
  history: HistoryEntry[];
  onReuse: (entry: HistoryEntry) => void;
  onCopy: (entry: HistoryEntry) => void;
  onDelete: (id: string) => void;
  onRequestClearAll: () => void;
  onOpenConverter: () => void;
}

export function HistoryPanel({
  history,
  onReuse,
  onCopy,
  onDelete,
  onRequestClearAll,
  onOpenConverter,
}: HistoryPanelProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | CategoryId>('all');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  const filteredHistory = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = history.filter((item) => {
      if (categoryFilter !== 'all' && item.categoryId !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      return (
        item.categoryName.toLowerCase().includes(q) ||
        item.fromUnitName.toLowerCase().includes(q) ||
        item.toUnitName.toLowerCase().includes(q) ||
        item.fromSymbol.toLowerCase().includes(q) ||
        item.toSymbol.toLowerCase().includes(q) ||
        String(item.inputValue).includes(q) ||
        item.formattedResult.toLowerCase().includes(q)
      );
    });

    return filtered.sort((a, b) =>
      sortOrder === 'newest' ? b.timestamp - a.timestamp : a.timestamp - b.timestamp
    );
  }, [history, searchQuery, categoryFilter, sortOrder]);

  return (
    <section aria-label="Conversion history" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            Conversion History
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Locally stored conversions ready to reuse or copy. Never leaves your browser.
          </p>
        </div>

        {history.length > 0 && (
          <button
            type="button"
            onClick={onRequestClearAll}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium border border-red-200 dark:border-red-900/60 bg-white dark:bg-slate-900 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Clear All History</span>
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center">
          <div className="mx-auto w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 flex items-center justify-center">
            <History className="w-6 h-6" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-slate-900 dark:text-slate-100">
            No conversions recorded yet
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
            Your recent calculations are automatically saved here after you enter values in the converter.
          </p>
          <button
            type="button"
            onClick={onOpenConverter}
            className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-indigo-600 hover:bg-indigo-700 text-white transition-colors min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <span>Open Converter</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
          {/* Controls bar */}
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search units, values, or categories..."
                aria-label="Search conversion history"
                className="w-full min-h-[40px] pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div className="flex items-center flex-wrap gap-2">
              <select
                aria-label="Filter history by category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value as 'all' | CategoryId)}
                className="min-h-[40px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <option value="all">All Categories ({history.length})</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setSortOrder((prev) => (prev === 'newest' ? 'oldest' : 'newest'))}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors min-h-[40px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <ArrowDownUp className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{sortOrder === 'newest' ? 'Newest first' : 'Oldest first'}</span>
              </button>
            </div>
          </div>

          {/* Table */}
          {filteredHistory.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No conversion history entries match your current filter.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <th className="py-3 pl-4 pr-3">Category</th>
                    <th className="py-3 px-3">Conversion</th>
                    <th className="py-3 px-3">Result</th>
                    <th className="py-3 px-3 hidden md:table-cell">Recorded</th>
                    <th className="py-3 pl-3 pr-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredHistory.map((entry) => (
                    <HistoryItem
                      key={entry.id}
                      entry={entry}
                      onReuse={onReuse}
                      onCopy={onCopy}
                      onDelete={onDelete}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
