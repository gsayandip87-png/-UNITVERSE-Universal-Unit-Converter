import { useCallback, useEffect, useState } from 'react';
import type { ThemeMode, UserSettings } from '../types/settings';
import type { PrecisionMode } from '../types/unit';
import {
  STORAGE_KEYS,
  readStorageObject,
  writeStorageValue,
} from '../utils/storageManager';

const VALID_PRECISIONS: PrecisionMode[] = ['auto', 2, 4, 6, 8];

function getInitialSystemTheme(): ThemeMode {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
}

function isUserSettings(value: unknown): value is UserSettings {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;
  const validTheme = candidate.theme === 'light' || candidate.theme === 'dark';
  const validPrecision = VALID_PRECISIONS.includes(candidate.precision as PrecisionMode);
  return validTheme && validPrecision;
}

export function useTheme(onError?: (msg: string) => void) {
  const [settings, setSettings] = useState<UserSettings>(() => {
    const defaultSettings: UserSettings = {
      theme: getInitialSystemTheme(),
      precision: 'auto',
    };
    const { data } = readStorageObject(STORAGE_KEYS.SETTINGS, defaultSettings, isUserSettings);
    return data;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings.theme]);

  const updateSettings = useCallback(
    (partial: Partial<UserSettings>): boolean => {
      const next: UserSettings = { ...settings, ...partial };
      const writeRes = writeStorageValue(STORAGE_KEYS.SETTINGS, next);
      if (!writeRes.success) {
        onError?.(writeRes.error ?? 'Could not save preferences to LocalStorage.');
        return false;
      }
      setSettings(next);
      return true;
    },
    [onError, settings]
  );

  const toggleTheme = useCallback(() => {
    const nextTheme: ThemeMode = settings.theme === 'dark' ? 'light' : 'dark';
    return updateSettings({ theme: nextTheme });
  }, [settings.theme, updateSettings]);

  const setPrecision = useCallback(
    (precision: PrecisionMode) => {
      return updateSettings({ precision });
    },
    [updateSettings]
  );

  const resetPreferences = useCallback((): boolean => {
    const defaultSettings: UserSettings = {
      theme: 'light',
      precision: 'auto',
    };
    const writeRes = writeStorageValue(STORAGE_KEYS.SETTINGS, defaultSettings);
    if (!writeRes.success) {
      onError?.(writeRes.error ?? 'Could not reset preferences in LocalStorage.');
      return false;
    }
    setSettings(defaultSettings);
    return true;
  }, [onError]);

  return {
    theme: settings.theme,
    precision: settings.precision,
    toggleTheme,
    setPrecision,
    resetPreferences,
  };
}
