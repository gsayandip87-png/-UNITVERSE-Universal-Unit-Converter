import { useCallback, useState } from 'react';
import { CATEGORY_MAP, getUnit } from '../engine/unitRegistry';
import type { FavouriteEntry } from '../types/favourite';
import type { CategoryId } from '../types/unit';
import {
  STORAGE_KEYS,
  readStorageArray,
  removeStorageKey,
  writeStorageValue,
} from '../utils/storageManager';
import { createUniqueId } from '../utils/uniqueId';

function isValidFavouriteEntry(item: unknown): item is FavouriteEntry {
  if (!item || typeof item !== 'object') return false;
  const e = item as Record<string, unknown>;
  if (
    typeof e.id !== 'string' ||
    typeof e.label !== 'string' ||
    typeof e.categoryId !== 'string' ||
    !(e.categoryId in CATEGORY_MAP) ||
    typeof e.fromUnitId !== 'string' ||
    typeof e.toUnitId !== 'string' ||
    typeof e.createdAt !== 'number'
  ) {
    return false;
  }
  const catId = e.categoryId as CategoryId;
  return Boolean(getUnit(catId, e.fromUnitId) && getUnit(catId, e.toUnitId));
}

export function useFavourites(onError?: (msg: string) => void) {
  const [favourites, setFavourites] = useState<FavouriteEntry[]>(() => {
    const { items } = readStorageArray(STORAGE_KEYS.FAVOURITES, isValidFavouriteEntry);
    return items.sort((a, b) => b.createdAt - a.createdAt);
  });

  const findFavouriteByPair = useCallback(
    (categoryId: CategoryId, fromUnitId: string, toUnitId: string): FavouriteEntry | undefined => {
      return favourites.find(
        (f) =>
          f.categoryId === categoryId &&
          f.fromUnitId === fromUnitId &&
          f.toUnitId === toUnitId
      );
    },
    [favourites]
  );

  const addFavourite = useCallback(
    (categoryId: CategoryId, fromUnitId: string, toUnitId: string, customLabel?: string): FavouriteEntry | null => {
      const existing = favourites.find(
        (f) =>
          f.categoryId === categoryId &&
          f.fromUnitId === fromUnitId &&
          f.toUnitId === toUnitId
      );
      if (existing) {
        return existing;
      }

      const fromUnit = getUnit(categoryId, fromUnitId);
      const toUnit = getUnit(categoryId, toUnitId);
      if (!fromUnit || !toUnit) {
        onError?.('Cannot save invalid unit pair to favourites.');
        return null;
      }

      const label = customLabel?.trim() || `${fromUnit.name} to ${toUnit.name}`;
      const newEntry: FavouriteEntry = {
        id: createUniqueId('fav'),
        label,
        categoryId,
        fromUnitId,
        toUnitId,
        createdAt: Date.now(),
      };

      const next = [newEntry, ...favourites];
      const writeRes = writeStorageValue(STORAGE_KEYS.FAVOURITES, next);
      if (!writeRes.success) {
        onError?.(writeRes.error ?? 'Failed to save favourite locally.');
        return null;
      }
      setFavourites(next);
      return newEntry;
    },
    [favourites, onError]
  );

  const removeFavourite = useCallback(
    (id: string): boolean => {
      const next = favourites.filter((item) => item.id !== id);
      const writeRes = writeStorageValue(STORAGE_KEYS.FAVOURITES, next);
      if (!writeRes.success) {
        onError?.(writeRes.error ?? 'Failed to remove favourite.');
        return false;
      }
      setFavourites(next);
      return true;
    },
    [favourites, onError]
  );

  const renameFavourite = useCallback(
    (id: string, newLabel: string): boolean => {
      const trimmed = newLabel.trim();
      if (!trimmed) {
        onError?.('Favourite name cannot be empty.');
        return false;
      }
      const next = favourites.map((item) =>
        item.id === id ? { ...item, label: trimmed } : item
      );
      const writeRes = writeStorageValue(STORAGE_KEYS.FAVOURITES, next);
      if (!writeRes.success) {
        onError?.(writeRes.error ?? 'Failed to rename favourite.');
        return false;
      }
      setFavourites(next);
      return true;
    },
    [favourites, onError]
  );

  const clearFavourites = useCallback((): boolean => {
    const res = removeStorageKey(STORAGE_KEYS.FAVOURITES);
    if (!res.success) {
      onError?.(res.error ?? 'Failed to clear favourites.');
      return false;
    }
    setFavourites([]);
    return true;
  }, [onError]);

  return {
    favourites,
    findFavouriteByPair,
    addFavourite,
    removeFavourite,
    renameFavourite,
    clearFavourites,
  };
}
