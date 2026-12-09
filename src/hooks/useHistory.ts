import { useCallback, useState } from 'react';
import { CATEGORY_MAP } from '../engine/unitRegistry';
import type { HistoryEntry } from '../types/conversion';
import type { CategoryId, PrecisionMode } from '../types/unit';
import {
  STORAGE_KEYS,
  readStorageArray,
  removeStorageKey,
  writeStorageValue,
} from '../utils/storageManager';
import { createUniqueId } from '../utils/uniqueId';

const MAX_HISTORY_ENTRIES = 200;
const VALID_PRECISIONS: PrecisionMode[] = ['auto', 2, 4, 6, 8];

function isValidHistoryEntry(item: unknown): item is HistoryEntry {
  if (!item || typeof item !== 'object') return false;
  const e = item as Record<string, unknown>;
  return (
    typeof e.id === 'string' &&
    typeof e.categoryId === 'string' &&
    e.categoryId in CATEGORY_MAP &&
    typeof e.categoryName === 'string' &&
    typeof e.inputValue === 'number' &&
    Number.isFinite(e.inputValue) &&
    typeof e.fromUnitId === 'string' &&
    typeof e.fromUnitName === 'string' &&
    typeof e.fromSymbol === 'string' &&
    typeof e.toUnitId === 'string' &&
    typeof e.toUnitName === 'string' &&
    typeof e.toSymbol === 'string' &&
    typeof e.resultValue === 'number' &&
    Number.isFinite(e.resultValue) &&
    typeof e.formattedResult === 'string' &&
    VALID_PRECISIONS.includes(e.precision as PrecisionMode) &&
    typeof e.timestamp === 'number' &&
    Number.isFinite(e.timestamp)
  );
}

export interface RecordConversionPayload {
  categoryId: CategoryId;
  categoryName: string;
  inputValue: number;
  fromUnitId: string;
  fromUnitName: string;
  fromSymbol: string;
  toUnitId: string;
  toUnitName: string;
  toSymbol: string;
  resultValue: number;
  formattedResult: string;
  precision: PrecisionMode;
}

export function buildHistorySignature(payload: {
  categoryId: CategoryId;
  fromUnitId: string;
  toUnitId: string;
  inputValue: number;
}): string {
  return `${payload.categoryId}|${payload.fromUnitId}|${payload.toUnitId}|${payload.inputValue}`;
}

export function useHistory(onError?: (msg: string) => void) {
  const [history, setHistory] = useState<HistoryEntry[]>(() => {
    const { items } = readStorageArray(STORAGE_KEYS.HISTORY, isValidHistoryEntry);
    return items.sort((a, b) => b.timestamp - a.timestamp);
  });

  const recordConversion = useCallback(
    (payload: RecordConversionPayload): boolean => {
      if (payload.fromUnitId === payload.toUnitId) {
        return false;
      }

      const newest = history[0];
      if (
        newest &&
        buildHistorySignature(newest) === buildHistorySignature(payload) &&
        newest.precision === payload.precision
      ) {
        return false;
      }

      const entry: HistoryEntry = {
        id: createUniqueId('hist'),
        ...payload,
        timestamp: Date.now(),
      };

      const next = [entry, ...history].slice(0, MAX_HISTORY_ENTRIES);
      const writeRes = writeStorageValue(STORAGE_KEYS.HISTORY, next);
      if (!writeRes.success) {
        onError?.(writeRes.error ?? 'Failed to save conversion to history.');
        return false;
      }
      setHistory(next);
      return true;
    },
    [history, onError]
  );

  const deleteHistoryItem = useCallback(
    (id: string): boolean => {
      const next = history.filter((item) => item.id !== id);
      const writeRes = writeStorageValue(STORAGE_KEYS.HISTORY, next);
      if (!writeRes.success) {
        onError?.(writeRes.error ?? 'Failed to delete history entry.');
        return false;
      }
      setHistory(next);
      return true;
    },
    [history, onError]
  );

  const clearHistory = useCallback((): boolean => {
    const res = removeStorageKey(STORAGE_KEYS.HISTORY);
    if (!res.success) {
      onError?.(res.error ?? 'Failed to clear history.');
      return false;
    }
    setHistory([]);
    return true;
  }, [onError]);

  return {
    history,
    recordConversion,
    deleteHistoryItem,
    clearHistory,
  };
}
