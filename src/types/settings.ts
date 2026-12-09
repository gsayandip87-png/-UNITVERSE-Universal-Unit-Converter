import type { PrecisionMode } from './unit';

export type ThemeMode = 'light' | 'dark';

export interface UserSettings {
  theme: ThemeMode;
  precision: PrecisionMode;
}

export type AppView = 'home' | 'converter' | 'history' | 'favourites' | 'about';

export type ToastVariant = 'success' | 'error' | 'info';

export interface ToastMessage {
  id: string;
  message: string;
  variant: ToastVariant;
}
