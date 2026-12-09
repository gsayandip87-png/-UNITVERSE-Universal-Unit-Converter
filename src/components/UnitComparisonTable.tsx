import { convertUnits } from '../engine/conversionEngine';
import type { CategoryDefinition } from '../types/category';
import type { PrecisionMode, UnitDefinition } from '../types/unit';

interface UnitComparisonTableProps {
  category: CategoryDefinition;
  fromUnit: UnitDefinition;
  rawInput: string;
  precision: PrecisionMode;
  isValidInput: boolean;
  onSelectTargetUnit: (unitId: string) => void;
}

export function UnitComparisonTable({
  category,
  fromUnit,
  rawInput,
  precision,
  isValidInput,
  onSelectTargetUnit,
}: UnitComparisonTableProps) {
  if (!isValidInput) return null;

  const otherUnits = category.units.filter((u) => u.id !== fromUnit.id);

  return (
    <section
      aria-label={`All ${category.name} equivalents`}
      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
    >
      <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            All {category.name} Equivalents
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Click any row to set it as your target unit.
          </p>
        </div>
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
          {otherUnits.length} units
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 sm:gap-px bg-slate-200 dark:bg-slate-800">
        {otherUnits.map((unit) => {
          const converted = convertUnits(
            rawInput,
            category.id,
            fromUnit.id,
            unit.id,
            precision
          );

          return (
            <button
              key={unit.id}
              type="button"
              onClick={() => onSelectTargetUnit(unit.id)}
              className="text-left p-4 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors flex items-baseline justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
            >
              <div className="min-w-0">
                <div className="text-xs font-medium text-slate-700 dark:text-slate-300 truncate">
                  {unit.name}
                </div>
                {unit.note && (
                  <div className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
                    {unit.note}
                  </div>
                )}
              </div>
              <div className="text-sm font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0">
                {converted.isValid ? `${converted.formattedResult} ${unit.symbol}` : '—'}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
