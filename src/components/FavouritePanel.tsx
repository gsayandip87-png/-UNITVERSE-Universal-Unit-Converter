import { Plus, Search, Star, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CATEGORIES, getCategory } from '../engine/unitRegistry';
import type { FavouriteEntry } from '../types/favourite';
import type { CategoryId } from '../types/unit';
import { FavouriteCard } from './FavouriteCard';

interface FavouritePanelProps {
  favourites: FavouriteEntry[];
  onQuickConvert: (fav: FavouriteEntry) => void;
  onAddFavourite: (
    categoryId: CategoryId,
    fromUnitId: string,
    toUnitId: string,
    label?: string
  ) => FavouriteEntry | null;
  onRenameFavourite: (id: string, newLabel: string) => boolean;
  onRemoveFavourite: (id: string) => void;
  onRequestClearAll: () => void;
}

export function FavouritePanel({
  favourites,
  onQuickConvert,
  onAddFavourite,
  onRenameFavourite,
  onRemoveFavourite,
  onRequestClearAll,
}: FavouritePanelProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | CategoryId>('all');
  const [showCreator, setShowCreator] = useState(false);

  const [newCategoryId, setNewCategoryId] = useState<CategoryId>('length');
  const newCategory = getCategory(newCategoryId);
  const [newFromUnitId, setNewFromUnitId] = useState(newCategory.defaultFromUnitId);
  const [newToUnitId, setNewToUnitId] = useState(newCategory.defaultToUnitId);
  const [newLabel, setNewLabel] = useState('');

  const handleCategoryChange = (catId: CategoryId) => {
    const cat = getCategory(catId);
    setNewCategoryId(catId);
    setNewFromUnitId(cat.defaultFromUnitId);
    setNewToUnitId(cat.defaultToUnitId);
  };

  const handleCreateFavourite = (e: React.FormEvent) => {
    e.preventDefault();
    const created = onAddFavourite(newCategoryId, newFromUnitId, newToUnitId, newLabel);
    if (created) {
      setNewLabel('');
      setShowCreator(false);
    }
  };

  const filteredFavourites = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return favourites.filter((fav) => {
      if (categoryFilter !== 'all' && fav.categoryId !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      const cat = getCategory(fav.categoryId);
      return (
        fav.label.toLowerCase().includes(q) ||
        cat.name.toLowerCase().includes(q) ||
        fav.fromUnitId.toLowerCase().includes(q) ||
        fav.toUnitId.toLowerCase().includes(q)
      );
    });
  }, [favourites, searchQuery, categoryFilter]);

  return (
    <section aria-label="Favourite conversions" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            Favourite Conversions
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Save your most-used unit pairs with custom names for one-click access.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowCreator((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium bg-indigo-600 hover:bg-indigo-700 text-white transition-colors whitespace-nowrap min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{showCreator ? 'Close Form' : 'New Favourite'}</span>
          </button>

          {favourites.length > 0 && (
            <button
              type="button"
              onClick={onRequestClearAll}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium border border-red-200 dark:border-red-900/60 bg-white dark:bg-slate-900 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors whitespace-nowrap min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear All</span>
            </button>
          )}
        </div>
      </div>

      {/* Inline Add Favourite form */}
      {showCreator && (
        <form
          onSubmit={handleCreateFavourite}
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4"
        >
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Save a Conversion Pair
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label
                htmlFor="fav-new-name"
                className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1"
              >
                Custom Label (optional)
              </label>
              <input
                id="fav-new-name"
                type="text"
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value)}
                placeholder="e.g. Highway Speed"
                className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label
                htmlFor="fav-new-category"
                className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1"
              >
                Category
              </label>
              <select
                id="fav-new-category"
                value={newCategoryId}
                onChange={(e) => handleCategoryChange(e.target.value as CategoryId)}
                className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="fav-new-from"
                className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1"
              >
                From Unit
              </label>
              <select
                id="fav-new-from"
                value={newFromUnitId}
                onChange={(e) => setNewFromUnitId(e.target.value)}
                className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100"
              >
                {newCategory.units.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.symbol})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="fav-new-to"
                className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1"
              >
                To Unit
              </label>
              <select
                id="fav-new-to"
                value={newToUnitId}
                onChange={(e) => setNewToUnitId(e.target.value)}
                className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100"
              >
                {newCategory.units.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.symbol})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowCreator(false)}
              className="px-4 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg text-xs font-medium bg-indigo-600 hover:bg-indigo-700 text-white"
            >
              Save Favourite
            </button>
          </div>
        </form>
      )}

      {favourites.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center">
          <div className="mx-auto w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-500 flex items-center justify-center">
            <Star className="w-6 h-6" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-slate-900 dark:text-slate-100">
            No favourite pairs saved yet
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
            Click “Add to Favourites” inside the converter or create a custom pair above for instant reuse.
          </p>
        </div>
      ) : (
        <>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search saved favourites..."
                aria-label="Search favourites"
                className="w-full min-h-[40px] pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <select
              aria-label="Filter favourites by category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as 'all' | CategoryId)}
              className="min-h-[40px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200"
            >
              <option value="all">All Categories ({favourites.length})</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {filteredFavourites.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No saved favourites match your search.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredFavourites.map((fav) => (
                <FavouriteCard
                  key={fav.id}
                  favourite={fav}
                  onQuickConvert={onQuickConvert}
                  onRename={onRenameFavourite}
                  onRemove={onRemoveFavourite}
                />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
