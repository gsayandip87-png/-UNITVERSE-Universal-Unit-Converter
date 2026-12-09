import { ArrowLeftRight, ArrowRight, ArrowUpRight, History, Star } from 'lucide-react';
import { useMemo, useState } from 'react';
import { convertUnits } from '../engine/conversionEngine';
import { formatInputNumber } from '../engine/resultFormatter';
import { CATEGORIES, getCategory, getUnit } from '../engine/unitRegistry';
import type { HistoryEntry } from '../types/conversion';
import type { FavouriteEntry } from '../types/favourite';
import type { CategoryId, PrecisionMode } from '../types/unit';
import { CategoryIcon } from '../utils/categoryIcons';
import { CategoryCard } from './CategoryCard';

interface DashboardProps {
  history: HistoryEntry[];
  favourites: FavouriteEntry[];
  precision: PrecisionMode;
  onSelectCategory: (categoryId: CategoryId) => void;
  onOpenConverter: () => void;
  onOpenHistory: () => void;
  onOpenFavourites: () => void;
  onReuseHistory: (entry: HistoryEntry) => void;
  onQuickConvertFavourite: (fav: FavouriteEntry) => void;
  onLoadPreset: (categoryId: CategoryId, fromUnitId: string, toUnitId: string, inputValue: string) => void;
}

const POPULAR_PRESETS: {
  label: string;
  categoryId: CategoryId;
  fromUnitId: string;
  toUnitId: string;
  sampleInput: string;
}[] = [
  { label: 'Kilometer → Mile', categoryId: 'length', fromUnitId: 'km', toUnitId: 'mi', sampleInput: '' },
  { label: 'Celsius → Fahrenheit', categoryId: 'temperature', fromUnitId: 'c', toUnitId: 'f', sampleInput: '' },
  { label: 'Kilogram → Pound', categoryId: 'mass', fromUnitId: 'kg', toUnitId: 'lb', sampleInput: '' },
  { label: 'Gigabyte → Gibibyte', categoryId: 'digitalStorage', fromUnitId: 'GB', toUnitId: 'GiB', sampleInput: '' },
  { label: 'Liter → US Gallon', categoryId: 'volume', fromUnitId: 'l', toUnitId: 'us_gal', sampleInput: '' },
];

export function Dashboard({
  history,
  favourites,
  precision,
  onSelectCategory,
  onOpenConverter,
  onOpenHistory,
  onOpenFavourites,
  onReuseHistory,
  onQuickConvertFavourite,
  onLoadPreset,
}: DashboardProps) {
  const [quickCatId, setQuickCatId] = useState<CategoryId>('length');
  const quickCat = getCategory(quickCatId);
  const [quickFromId, setQuickFromId] = useState<string>('km');
  const [quickToId, setQuickToId] = useState<string>('mi');
  const [quickValue, setQuickValue] = useState<string>('');

  const quickOutput = useMemo(
    () => convertUnits(quickValue, quickCatId, quickFromId, quickToId, precision),
    [quickValue, quickCatId, quickFromId, quickToId, precision]
  );

  const handleQuickCategoryChange = (nextCatId: CategoryId) => {
    const cat = getCategory(nextCatId);
    setQuickCatId(nextCatId);
    setQuickFromId(cat.defaultFromUnitId);
    setQuickToId(cat.defaultToUnitId);
    if (nextCatId !== 'temperature') {
      const n = Number(quickValue.trim());
      if (quickValue.trim() !== '' && !Number.isNaN(n) && n < 0) setQuickValue('');
    }
  };

  const handleQuickSwap = () => {
    setQuickFromId(quickToId);
    setQuickToId(quickFromId);
  };

  const recentItems = history.slice(0, 5);
  const topFavourites = favourites.slice(0, 5);
  const quickToUnit = getUnit(quickCatId, quickToId);

  return (
    <div className="space-y-10">
      {/* Welcome & Quick Start Split */}
      <section className="grid grid-cols-1 xl:grid-cols-[1.15fr_1fr] gap-6 items-stretch">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              Convert Anything. Understand Everything.
            </p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight text-balance">
              Welcome to UNITVERSE
            </h1>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
              Your universal destination for fast, accurate, and effortless unit conversions.
              Every calculation runs locally in your browser with zero external requests.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenConverter}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <span>Open Full Converter</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenHistory}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <History className="w-4 h-4 text-slate-500" aria-hidden="true" />
              <span>History ({history.length})</span>
            </button>
          </div>
        </div>

        {/* Quick Start Converter */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Quick Start Converter
              </h2>
              <button
                type="button"
                onClick={() =>
                  onLoadPreset(quickCatId, quickFromId, quickToId, quickValue)
                }
                className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap"
              >
                Expand workspace →
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="qs-category"
                  className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1"
                >
                  Category
                </label>
                <select
                  id="qs-category"
                  value={quickCatId}
                  onChange={(e) => handleQuickCategoryChange(e.target.value as CategoryId)}
                  className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-medium text-slate-900 dark:text-slate-100"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="qs-value"
                  className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1"
                >
                  Value
                </label>
                <input
                  id="qs-value"
                  type="text"
                  inputMode="decimal"
                  placeholder="0"
                  value={quickValue}
                  onChange={(e) => setQuickValue(e.target.value)}
                  className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono tabular-nums text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-end gap-2">
              <div>
                <label
                  htmlFor="qs-from"
                  className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1"
                >
                  From
                </label>
                <select
                  id="qs-from"
                  value={quickFromId}
                  onChange={(e) => setQuickFromId(e.target.value)}
                  className="w-full min-h-[40px] px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-900 dark:text-slate-100"
                >
                  {quickCat.units.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name} ({u.symbol})
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={handleQuickSwap}
                aria-label="Swap quick converter units"
                className="w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <ArrowLeftRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <div>
                <label
                  htmlFor="qs-to"
                  className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1"
                >
                  To
                </label>
                <select
                  id="qs-to"
                  value={quickToId}
                  onChange={(e) => setQuickToId(e.target.value)}
                  className="w-full min-h-[40px] px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-900 dark:text-slate-100"
                >
                  {quickCat.units.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name} ({u.symbol})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80">
            {quickOutput.isValid ? (
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Result
                </span>
                <span className="text-xl font-mono font-semibold tabular-nums text-indigo-600 dark:text-indigo-400 truncate">
                  {quickOutput.formattedResult} {quickToUnit?.symbol}
                </span>
              </div>
            ) : quickOutput.isEmpty ? (
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Result
                </span>
                <span className="text-sm font-mono text-slate-400 dark:text-slate-500">
                  Enter a value above
                </span>
              </div>
            ) : (
              <div className="text-xs font-medium text-red-600 dark:text-red-400">
                {quickOutput.errorMessage ?? 'Enter a valid numerical value.'}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 8 Quick Conversion Categories */}
      <section aria-labelledby="dashboard-categories-heading">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div>
            <h2
              id="dashboard-categories-heading"
              className="text-xl font-bold text-slate-900 dark:text-slate-100 tracking-tight"
            >
              Conversion Categories
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Select a category to open the full unit conversion workspace.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {CATEGORIES.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onSelect={onSelectCategory}
            />
          ))}
        </div>
      </section>

      {/* Quick Access Section: Recent, Favourites, Popular */}
      <section aria-label="Quick access panels" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Conversions */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <History className="w-4 h-4 text-slate-400" aria-hidden="true" />
                <span>Recent Conversions</span>
              </h3>
              <button
                type="button"
                onClick={onOpenHistory}
                className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                View all
              </button>
            </div>

            {recentItems.length === 0 ? (
              <p className="py-6 text-sm text-slate-500 dark:text-slate-400">
                No recent conversions yet. Start converting to build your local history.
              </p>
            ) : (
              <ul className="divide-y divide-slate-100 dark:divide-slate-800/70">
                {recentItems.map((entry) => (
                  <li key={entry.id}>
                    <button
                      type="button"
                      onClick={() => onReuseHistory(entry)}
                      className="w-full py-2.5 flex items-center justify-between gap-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800/40 rounded-lg px-1.5 -mx-1.5 transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-mono tabular-nums text-slate-900 dark:text-slate-100 truncate">
                          {formatInputNumber(entry.inputValue)} {entry.fromSymbol} ={' '}
                          <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                            {entry.formattedResult} {entry.toSymbol}
                          </span>
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {entry.categoryName}
                        </div>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Favourite Conversions */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-500" aria-hidden="true" />
                <span>Favourite Conversions</span>
              </h3>
              <button
                type="button"
                onClick={onOpenFavourites}
                className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                Manage
              </button>
            </div>

            {topFavourites.length === 0 ? (
              <p className="py-6 text-sm text-slate-500 dark:text-slate-400">
                Save frequently used unit pairs in the converter for instant one-click access.
              </p>
            ) : (
              <ul className="divide-y divide-slate-100 dark:divide-slate-800/70">
                {topFavourites.map((fav) => {
                  const fromU = getUnit(fav.categoryId, fav.fromUnitId);
                  const toU = getUnit(fav.categoryId, fav.toUnitId);
                  return (
                    <li key={fav.id}>
                      <button
                        type="button"
                        onClick={() => onQuickConvertFavourite(fav)}
                        className="w-full py-2.5 flex items-center justify-between gap-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800/40 rounded-lg px-1.5 -mx-1.5 transition-colors"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                            {fav.label}
                          </div>
                          <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                            {fromU?.symbol} → {toU?.symbol}
                          </div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        {/* Popular Conversion Pairs */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between">
          <div>
            <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Popular Conversion Pairs
              </h3>
            </div>

            <ul className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {POPULAR_PRESETS.map((preset) => (
                <li key={preset.label}>
                  <button
                    type="button"
                    onClick={() =>
                      onLoadPreset(
                        preset.categoryId,
                        preset.fromUnitId,
                        preset.toUnitId,
                        preset.sampleInput
                      )
                    }
                    className="w-full py-2.5 flex items-center justify-between gap-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800/40 rounded-lg px-1.5 -mx-1.5 transition-colors"
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <CategoryIcon
                        categoryId={preset.categoryId}
                        className="w-3.5 h-3.5 text-slate-400 shrink-0"
                      />
                      <span className="text-xs font-medium text-slate-800 dark:text-slate-200 truncate">
                        {preset.label}
                      </span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
