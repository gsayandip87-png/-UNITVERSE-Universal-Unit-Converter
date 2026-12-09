import { Copy, History, RotateCcw, Star } from 'lucide-react';
import type { CategoryDefinition } from '../types/category';
import type { ConversionOutput } from '../types/conversion';
import type { FavouriteEntry } from '../types/favourite';
import type { CategoryId, PrecisionMode, UnitDefinition } from '../types/unit';
import { CategoryIcon } from '../utils/categoryIcons';
import { CategorySelector } from './CategorySelector';
import { ConversionResult } from './ConversionResult';
import { PrecisionSelector } from './PrecisionSelector';
import { SwapButton } from './SwapButton';
import { UnitSelector } from './UnitSelector';
import { ValueInput } from './ValueInput';

interface ConversionCardProps {
  category: CategoryDefinition;
  fromUnit: UnitDefinition;
  toUnit: UnitDefinition;
  rawInput: string;
  precision: PrecisionMode;
  output: ConversionOutput;
  activeFavourite: FavouriteEntry | undefined;
  autoFocusInput?: boolean;
  onSelectCategory: (categoryId: CategoryId) => void;
  onChangeInput: (val: string) => void;
  onChangeFromUnit: (unitId: string) => void;
  onChangeToUnit: (unitId: string) => void;
  onSwapUnits: () => void;
  onChangePrecision: (precision: PrecisionMode) => void;
  onClearInput: () => void;
  onResetConverter: () => void;
  onCopyText: (text: string, label: string) => void;
  onToggleFavourite: () => void;
  onOpenHistory: () => void;
}

export function ConversionCard({
  category,
  fromUnit,
  toUnit,
  rawInput,
  precision,
  output,
  activeFavourite,
  autoFocusInput = true,
  onSelectCategory,
  onChangeInput,
  onChangeFromUnit,
  onChangeToUnit,
  onSwapUnits,
  onChangePrecision,
  onClearInput,
  onResetConverter,
  onCopyText,
  onToggleFavourite,
  onOpenHistory,
}: ConversionCardProps) {
  const isFavourited = Boolean(activeFavourite);

  return (
    <section
      aria-label={`${category.name} unit converter`}
      className="w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7"
    >
      {/* Top workspace header */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
            <CategoryIcon categoryId={category.id} className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
              {category.name} Converter
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
              {category.description}
            </p>
          </div>
        </div>

        <div className="flex items-center flex-wrap gap-3">
          <PrecisionSelector precision={precision} onChange={onChangePrecision} />
        </div>
      </div>

      {/* Responsive category switcher for mobile/tablet */}
      <div className="lg:hidden pt-5">
        <CategorySelector
          selectedCategoryId={category.id}
          onSelectCategory={onSelectCategory}
        />
      </div>

      {/* Main two-panel conversion grid */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-5 items-start">
        {/* Source Panel */}
        <div className="flex flex-col gap-4">
          <UnitSelector
            id="from-unit-select"
            label="From Unit"
            selectedUnitId={fromUnit.id}
            units={category.units}
            onChange={onChangeFromUnit}
          />
          <ValueInput
            id="conversion-value-input"
            value={rawInput}
            unitSymbol={fromUnit.symbol}
            unitName={fromUnit.name}
            errorMessage={output.errorMessage}
            autoFocus={autoFocusInput}
            onChange={onChangeInput}
            onClear={onClearInput}
          />
        </div>

        {/* Center Swap */}
        <div className="md:pt-11 flex justify-center">
          <SwapButton onSwap={onSwapUnits} />
        </div>

        {/* Target Panel */}
        <div className="flex flex-col gap-4">
          <UnitSelector
            id="to-unit-select"
            label="To Unit"
            selectedUnitId={toUnit.id}
            units={category.units}
            onChange={onChangeToUnit}
          />
          <ConversionResult
            output={output}
            toUnit={toUnit}
            onCopyValue={(val) => onCopyText(val, 'Converted number copied')}
          />
        </div>
      </div>

      {/* Result expression & quick actions */}
      <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="min-w-0">
          {output.isValid ? (
            <div className="space-y-1">
              <div className="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 tabular-nums break-words">
                {output.fullExpression}
              </div>
              <div className="text-sm font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                {output.compactExpression}
              </div>
            </div>
          ) : (
            <div className="text-sm text-slate-500 dark:text-slate-400">
              {output.isEmpty
                ? 'Type any numerical value above for an instant local conversion.'
                : 'Adjust the input value to calculate a valid conversion.'}
            </div>
          )}
        </div>

        <div className="flex items-center flex-wrap gap-2 shrink-0">
          <button
            type="button"
            disabled={!output.isValid}
            onClick={() => onCopyText(output.fullExpression, 'Full conversion expression copied')}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Copy Expression</span>
          </button>

          <button
            type="button"
            onClick={onToggleFavourite}
            aria-pressed={isFavourited}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
              isFavourited
                ? 'border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-950/80'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Star
              className={`w-3.5 h-3.5 ${isFavourited ? 'fill-amber-500 text-amber-500' : ''}`}
              aria-hidden="true"
            />
            <span>{isFavourited ? 'Saved to Favourites' : 'Add to Favourites'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenHistory}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <History className="w-3.5 h-3.5" aria-hidden="true" />
            <span>View History</span>
          </button>

          <button
            type="button"
            onClick={onResetConverter}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Category Methodology Note */}
      <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/70 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
        <span className="font-semibold text-slate-700 dark:text-slate-300">Formula standard: </span>
        {category.methodologyNote}
      </div>
    </section>
  );
}
