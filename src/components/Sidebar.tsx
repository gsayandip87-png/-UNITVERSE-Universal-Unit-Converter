import { History, Star } from 'lucide-react';
import { CATEGORIES } from '../engine/unitRegistry';
import type { AppView } from '../types/settings';
import type { CategoryId } from '../types/unit';
import { CategoryIcon } from '../utils/categoryIcons';

interface SidebarProps {
  activeCategoryId: CategoryId;
  activeView: AppView;
  historyCount: number;
  favouritesCount: number;
  onSelectCategory: (categoryId: CategoryId) => void;
  onNavigate: (view: AppView) => void;
}

export function Sidebar({
  activeCategoryId,
  activeView,
  historyCount,
  favouritesCount,
  onSelectCategory,
  onNavigate,
}: SidebarProps) {
  return (
    <aside
      aria-label="Measurement categories"
      className="hidden lg:flex lg:flex-col w-64 shrink-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 min-h-[calc(100vh-4rem)] py-6 px-4"
    >
      <div className="px-3 mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
        Categories
      </div>

      <ul className="flex flex-col gap-1">
        {CATEGORIES.map((category) => {
          const isSelected = activeView === 'converter' && activeCategoryId === category.id;
          return (
            <li key={category.id}>
              <button
                type="button"
                onClick={() => {
                  onSelectCategory(category.id);
                  onNavigate('converter');
                }}
                aria-current={isSelected ? 'true' : undefined}
                className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 min-h-[40px] ${
                  isSelected
                    ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <CategoryIcon
                    categoryId={category.id}
                    className={`w-4 h-4 shrink-0 ${
                      isSelected
                        ? 'text-indigo-600 dark:text-indigo-400'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  />
                  <span className="truncate">{category.name}</span>
                </span>
                <span className="text-xs font-mono tabular-nums text-slate-400 dark:text-slate-500 shrink-0">
                  {category.units.length}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
        <div className="px-3 mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          Workspace
        </div>
        <ul className="flex flex-col gap-1">
          <li>
            <button
              type="button"
              onClick={() => onNavigate('history')}
              className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 min-h-[40px] ${
                activeView === 'history'
                  ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
              }`}
            >
              <span className="flex items-center gap-3">
                <History className="w-4 h-4 text-slate-400 dark:text-slate-500" aria-hidden="true" />
                <span>History</span>
              </span>
              <span className="text-xs font-mono tabular-nums text-slate-400 dark:text-slate-500">
                {historyCount}
              </span>
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => onNavigate('favourites')}
              className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 min-h-[40px] ${
                activeView === 'favourites'
                  ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
              }`}
            >
              <span className="flex items-center gap-3">
                <Star className="w-4 h-4 text-slate-400 dark:text-slate-500" aria-hidden="true" />
                <span>Favourites</span>
              </span>
              <span className="text-xs font-mono tabular-nums text-slate-400 dark:text-slate-500">
                {favouritesCount}
              </span>
            </button>
          </li>
        </ul>
      </div>
    </aside>
  );
}
