import type { CategoryId, PrecisionMode } from './unit';

export interface ValidationResult {
  isValid: boolean;
  numericValue: number | null;
  errorMessage: string | null;
  isEmpty: boolean;
}

export interface ConversionOutput {
  isValid: boolean;
  isEmpty: boolean;
  errorMessage: string | null;
  rawInput: string;
  numericInput: number | null;
  rawResult: number | null;
  formattedResult: string;
  formattedInput: string;
  compactExpression: string;
  fullExpression: string;
  usedScientificNotation: boolean;
}

export interface HistoryEntry {
  id: string;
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
  timestamp: number;
}
