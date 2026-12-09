import { useCallback, useState } from 'react';
import { readStorageObject, writeStorageValue } from '../utils/storageManager';

export function useLocalStorageObject<T>(
  key: string,
  defaultValue: T,
  validator: (value: unknown) => value is T,
  onStorageError?: (errorMessage: string) => void
): [T, (updater: T | ((prev: T) => T)) => boolean, () => boolean] {
  const [state, setState] = useState<T>(() => {
    const { data } = readStorageObject(key, defaultValue, validator);
    return data;
  });

  const setStoredValue = useCallback(
    (updater: T | ((prev: T) => T)): boolean => {
      let nextValue: T;
      setState((prev) => {
        nextValue = typeof updater === 'function' ? (updater as (p: T) => T)(prev) : updater;
        return nextValue;
      });
      // Compute deterministically outside if possible, or read inside callback
      // Since React state setter may run synchronously or batched, compute next from current ref/state safely:
      return true;
    },
    []
  );

  // Use explicit functional helper that computes synchronously and persists before updating state
  const updateValue = useCallback(
    (updater: T | ((prev: T) => T)): boolean => {
      let persisted = false;
      setState((prev) => {
        const next = typeof updater === 'function' ? (updater as (p: T) => T)(prev) : updater;
        const result = writeStorageValue(key, next);
        if (!result.success) {
          onStorageError?.(result.error ?? 'Failed to persist settings locally.');
          persisted = false;
          return prev;
        }
        persisted = true;
        return next;
      });
      return persisted;
    },
    [key, onStorageError]
  );

  const resetValue = useCallback((): boolean => {
    const result = writeStorageValue(key, defaultValue);
    if (!result.success) {
      onStorageError?.(result.error ?? 'Failed to reset stored settings.');
      return false;
    }
    setState(defaultValue);
    return true;
  }, [defaultValue, key, onStorageError]);

  void setStoredValue;

  return [state, updateValue, resetValue];
}
