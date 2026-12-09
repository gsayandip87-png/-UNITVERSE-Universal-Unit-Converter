import { ArrowRight, Check, Pencil, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { getCategory, getUnit } from '../engine/unitRegistry';
import type { FavouriteEntry } from '../types/favourite';
import { CategoryIcon } from '../utils/categoryIcons';

interface FavouriteCardProps {
  favourite: FavouriteEntry;
  onQuickConvert: (fav: FavouriteEntry) => void;
  onRename: (id: string, newLabel: string) => boolean;
  onRemove: (id: string) => void;
}

export function FavouriteCard({
  favourite,
  onQuickConvert,
  onRename,
  onRemove,
}: FavouriteCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftLabel, setDraftLabel] = useState(favourite.label);

  const category = getCategory(favourite.categoryId);
  const fromUnit = getUnit(favourite.categoryId, favourite.fromUnitId);
  const toUnit = getUnit(favourite.categoryId, favourite.toUnitId);

  const handleSaveRename = () => {
    const ok = onRename(favourite.id, draftLabel);
    if (ok) {
      setIsEditing(false);
    }
  };

  return (
    <div className="flex flex-col justify-between p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <CategoryIcon categoryId={favourite.categoryId} className="w-3.5 h-3.5" />
            <span>{category.name}</span>
          </div>

          <div className="flex items-center gap-1">
            {!isEditing && (
              <button
                type="button"
                onClick={() => {
                  setDraftLabel(favourite.label);
                  setIsEditing(true);
                }}
                aria-label={`Rename ${favourite.label}`}
                title="Rename favourite"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={() => onRemove(favourite.id)}
              aria-label={`Remove ${favourite.label} from favourites`}
              title="Remove favourite"
              className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {isEditing ? (
          <div className="mt-2.5 flex items-center gap-1.5">
            <input
              type="text"
              value={draftLabel}
              onChange={(e) => setDraftLabel(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSaveRename();
                if (e.key === 'Escape') setIsEditing(false);
              }}
              aria-label="Favourite name"
              autoFocus
              className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg border border-indigo-400 bg-slate-50 dark:bg-slate-950 text-sm font-medium text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            />
            <button
              type="button"
              onClick={handleSaveRename}
              aria-label="Save name"
              className="p-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
            >
              <Check className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              aria-label="Cancel rename"
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <h3 className="mt-2 text-base font-semibold text-slate-900 dark:text-slate-100 break-words">
            {favourite.label}
          </h3>
        )}

        <div className="mt-2 text-sm text-slate-600 dark:text-slate-400 font-mono">
          {fromUnit?.name} ({fromUnit?.symbol}) → {toUnit?.name} ({toUnit?.symbol})
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-end">
        <button
          type="button"
          onClick={() => onQuickConvert(favourite)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-indigo-600 hover:bg-indigo-700 text-white transition-colors min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <span>Quick Convert</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
