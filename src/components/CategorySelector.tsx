import { CATEGORIES } from '../engine/unitRegistry';
import type { CategoryId } from '../types/unit';
import { CategoryIcon } from '../utils/categoryIcons';

interface CategorySelectorProps {
  selectedCategoryId: CategoryId;
  onSelectCategory: (categoryId: CategoryId) => void;
}

export function CategorySelector({
  selectedCategoryId,
  onSelectCategory,
}: CategorySelectorProps) {
  return (
    <div className="w-full">
      {/* Compact select for mobile / tablet */}
      <div className="lg:hidden">
        <label
          htmlFor="category-select"
          className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5"
        >
          Measurement Category
        </label>
        <div className="relative">
          <select
            id="category-select"
            value={selectedCategoryId}
            onChange={(e) => onSelectCategory(e.target.value as CategoryId)}
            className="w-full min-h-[44px] pl-3.5 pr-9 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-medium text-slate-900 dark:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name} ({cat.units.length} units)
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Quick horizontal category strip on medium screens where sidebar is hidden */}
      <div className="hidden md:flex lg:hidden items-center gap-1.5 flex-wrap mt-3">
        {CATEGORIES.map((cat) => {
          const isActive = cat.id === selectedCategoryId;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                isActive
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              <CategoryIcon categoryId={cat.id} className="w-3.5 h-3.5" />
              <span>{cat.shortName}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
