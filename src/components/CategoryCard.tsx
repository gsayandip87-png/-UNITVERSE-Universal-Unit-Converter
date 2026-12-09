import { ArrowRight } from 'lucide-react';
import type { CategoryDefinition } from '../types/category';
import type { CategoryId } from '../types/unit';
import { CategoryIcon } from '../utils/categoryIcons';

interface CategoryCardProps {
  category: CategoryDefinition;
  onSelect: (categoryId: CategoryId) => void;
}

export function CategoryCard({ category, onSelect }: CategoryCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(category.id)}
      className="group text-left flex flex-col justify-between p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400 dark:hover:border-indigo-500 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="w-10 h-10 rounded-lg bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
            <CategoryIcon categoryId={category.id} className="w-5 h-5" />
          </div>
          <ArrowRight
            className="w-4 h-4 text-slate-400 dark:text-slate-500 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-transform duration-150"
            aria-hidden="true"
          />
        </div>

        <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-slate-100">
          {category.name}
        </h3>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          {category.description}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
        <span>{category.units.length} units</span>
        <span aria-hidden="true">·</span>
        <span>Base {category.baseUnitId}</span>
      </div>
    </button>
  );
}
