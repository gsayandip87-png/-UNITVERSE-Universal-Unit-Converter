export const STORAGE_KEYS = {
  HISTORY: 'unitverse_history',
  FAVOURITES: 'unitverse_favourites',
  SETTINGS: 'unitverse_settings',
} as const;

export interface StorageOperationResult<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export function isLocalStorageAvailable(): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return false;
    }
    const testKey = '__unitverse_storage_test__';
    window.localStorage.setItem(testKey, '1');
    window.localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

export function readStorageArray<T>(
  key: string,
  validator: (item: unknown) => item is T
): { items: T[]; hadCorruption: boolean; available: boolean } {
  if (!isLocalStorageAvailable()) {
    return { items: [], hadCorruption: false, available: false };
  }

  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return { items: [], hadCorruption: false, available: true };
    }

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return { items: [], hadCorruption: true, available: true };
    }

    const validItems: T[] = [];
    let hadCorruption = false;

    for (const entry of parsed) {
      if (validator(entry)) {
        validItems.push(entry);
      } else {
        hadCorruption = true;
      }
    }

    return { items: validItems, hadCorruption, available: true };
  } catch {
    return { items: [], hadCorruption: true, available: true };
  }
}

export function readStorageObject<T>(
  key: string,
  fallback: T,
  validator: (obj: unknown) => obj is T
): { data: T; available: boolean } {
  if (!isLocalStorageAvailable()) {
    return { data: fallback, available: false };
  }

  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return { data: fallback, available: true };
    }
    const parsed: unknown = JSON.parse(raw);
    if (validator(parsed)) {
      return { data: parsed, available: true };
    }
    return { data: fallback, available: true };
  } catch {
    return { data: fallback, available: true };
  }
}

export function writeStorageValue<T>(key: string, value: T): StorageOperationResult<T> {
  if (!isLocalStorageAvailable()) {
    return {
      success: false,
      error: 'Browser local storage is unavailable or disabled.',
    };
  }

  try {
    const serialized = JSON.stringify(value);
    window.localStorage.setItem(key, serialized);
    return { success: true, data: value };
  } catch (err) {
    const message =
      err instanceof DOMException &&
      (err.name === 'QuotaExceededError' || err.name === 'NS_ERROR_DOM_QUOTA_REACHED')
        ? 'Local storage quota exceeded. Clear old history entries to free space.'
        : 'Failed to save data to browser local storage.';
    return { success: false, error: message };
  }
}

export function removeStorageKey(key: string): StorageOperationResult<null> {
  if (!isLocalStorageAvailable()) {
    return {
      success: false,
      error: 'Browser local storage is unavailable.',
    };
  }
  try {
    window.localStorage.removeItem(key);
    return { success: true, data: null };
  } catch {
    return {
      success: false,
      error: 'Unable to clear data from local storage.',
    };
  }
}
