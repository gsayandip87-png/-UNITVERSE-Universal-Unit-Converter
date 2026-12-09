import { Database, ShieldCheck, Trash2 } from 'lucide-react';
import { CATEGORIES } from '../engine/unitRegistry';
import { CategoryIcon } from '../utils/categoryIcons';

interface AboutPanelProps {
  historyCount: number;
  favouritesCount: number;
  onRequestClearHistory: () => void;
  onRequestClearFavourites: () => void;
  onRequestResetPreferences: () => void;
  onRequestClearAllData: () => void;
}

export function AboutPanel({
  historyCount,
  favouritesCount,
  onRequestClearHistory,
  onRequestClearFavourites,
  onRequestResetPreferences,
  onRequestClearAllData,
}: AboutPanelProps) {
  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8">
        <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
          Select. Convert. Save. Simplify.
        </p>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
          About UNITVERSE
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
          UNITVERSE is a precision utility application designed for students, engineers, scientists,
          and everyday users. Every conversion formula, unit definition, validation check, and saved
          record runs directly inside your browser with zero backend servers or external API calls.
        </p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                100% Client-Side &amp; Private
              </h2>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                No analytics, no tracking scripts, no cloud sync, and no external conversion APIs.
                All calculations stay strictly on your device.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Database className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Browser LocalStorage Persistence
              </h2>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Saved history, favourites, and preferences persist in this browser&apos;s LocalStorage.
                Note: locally stored information is not available in another browser or device.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Conversion Standards & Formula Reference */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8">
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
          Supported Categories &amp; Mathematical Standards
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Internal calculations maintain full IEEE-754 floating-point precision and round only when formatting results.
        </p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50"
            >
              <div className="flex items-center gap-2.5">
                <CategoryIcon categoryId={cat.id} className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {cat.name}
                </h3>
                <span className="text-xs text-slate-500 dark:text-slate-400 ml-auto tabular-nums">
                  {cat.units.length} units
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {cat.methodologyNote}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Local Data Management */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8">
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
          Local Data Management
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Manage data stored locally in this browser. Destructive actions require confirmation.
        </p>

        <div className="mt-6 divide-y divide-slate-200 dark:divide-slate-800">
          <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Clear Conversion History
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                Currently storing {historyCount} conversion {historyCount === 1 ? 'record' : 'records'} in unitverse_history.
              </div>
            </div>
            <button
              type="button"
              disabled={historyCount === 0}
              onClick={onRequestClearHistory}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none transition-colors self-start sm:self-auto"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear History</span>
            </button>
          </div>

          <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Clear Favourite Conversions
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                Currently storing {favouritesCount} saved {favouritesCount === 1 ? 'pair' : 'pairs'} in unitverse_favourites.
              </div>
            </div>
            <button
              type="button"
              disabled={favouritesCount === 0}
              onClick={onRequestClearFavourites}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none transition-colors self-start sm:self-auto"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear Favourites</span>
            </button>
          </div>

          <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Reset Preferences
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Restores default light theme and automatic decimal precision in unitverse_settings.
              </div>
            </div>
            <button
              type="button"
              onClick={onRequestResetPreferences}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors self-start sm:self-auto"
            >
              <span>Reset Preferences</span>
            </button>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-sm font-semibold text-red-600 dark:text-red-400">
                Clear All Local Data
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Removes all history, favourites, and saved preferences from this browser.
              </div>
            </div>
            <button
              type="button"
              onClick={onRequestClearAllData}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium bg-red-600 hover:bg-red-700 text-white transition-colors self-start sm:self-auto"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear All Data</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
