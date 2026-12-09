import type { UnitDefinition } from '../types/unit';

interface UnitSelectorProps {
  id: string;
  label: string;
  selectedUnitId: string;
  units: UnitDefinition[];
  onChange: (unitId: string) => void;
}

export function UnitSelector({
  id,
  label,
  selectedUnitId,
  units,
  onChange,
}: UnitSelectorProps) {
  const selectedUnit = units.find((u) => u.id === selectedUnitId);

  return (
    <div className="w-full">
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <label
          htmlFor={id}
          className="text-xs font-medium text-slate-600 dark:text-slate-400"
        >
          {label}
        </label>
        {selectedUnit?.note && (
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {selectedUnit.note}
          </span>
        )}
      </div>

      <select
        id={id}
        value={selectedUnitId}
        onChange={(e) => onChange(e.target.value)}
        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-medium text-slate-900 dark:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-colors"
      >
        {units.map((unit) => (
          <option key={unit.id} value={unit.id}>
            {unit.name} ({unit.symbol}){unit.note ? ` · ${unit.note}` : ''}
          </option>
        ))}
      </select>
    </div>
  );
}
