import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { convertUnits } from '../engine/conversionEngine';
import { getCategory, getUnit } from '../engine/unitRegistry';
import type { ConversionOutput, HistoryEntry } from '../types/conversion';
import type { FavouriteEntry } from '../types/favourite';
import type { CategoryId, PrecisionMode } from '../types/unit';
import { buildHistorySignature, type RecordConversionPayload } from './useHistory';

interface UseConverterOptions {
  precision: PrecisionMode;
  onRecordHistory: (payload: RecordConversionPayload) => boolean;
}

export function useConverter({ precision, onRecordHistory }: UseConverterOptions) {
  const initialCategory = getCategory('length');

  const [categoryId, setCategoryId] = useState<CategoryId>('length');
  const [fromUnitId, setFromUnitId] = useState<string>(initialCategory.defaultFromUnitId);
  const [toUnitId, setToUnitId] = useState<string>(initialCategory.defaultToUnitId);
  const [rawInput, setRawInput] = useState<string>('100');

  const lastRecordedSigRef = useRef<string>('length|km|mi|100');
  const debounceTimerRef = useRef<number | null>(null);

  const category = useMemo(() => getCategory(categoryId), [categoryId]);
  const fromUnit = useMemo(
    () => getUnit(categoryId, fromUnitId) ?? category.units[0],
    [categoryId, fromUnitId, category]
  );
  const toUnit = useMemo(
    () => getUnit(categoryId, toUnitId) ?? category.units[1] ?? category.units[0],
    [categoryId, toUnitId, category]
  );

  const output: ConversionOutput = useMemo(
    () => convertUnits(rawInput, categoryId, fromUnit.id, toUnit.id, precision),
    [rawInput, categoryId, fromUnit.id, toUnit.id, precision]
  );

  // Debounced history recording for valid conversions
  useEffect(() => {
    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }

    if (
      !output.isValid ||
      output.numericInput === null ||
      output.rawResult === null ||
      fromUnit.id === toUnit.id
    ) {
      return;
    }

    const sig = buildHistorySignature({
      categoryId,
      fromUnitId: fromUnit.id,
      toUnitId: toUnit.id,
      inputValue: output.numericInput,
    });

    if (sig === lastRecordedSigRef.current) {
      return;
    }

    debounceTimerRef.current = window.setTimeout(() => {
      const recorded = onRecordHistory({
        categoryId,
        categoryName: category.name,
        inputValue: output.numericInput as number,
        fromUnitId: fromUnit.id,
        fromUnitName: fromUnit.name,
        fromSymbol: fromUnit.symbol,
        toUnitId: toUnit.id,
        toUnitName: toUnit.name,
        toSymbol: toUnit.symbol,
        resultValue: output.rawResult as number,
        formattedResult: output.formattedResult,
        precision,
      });
      if (recorded) {
        lastRecordedSigRef.current = sig;
      }
    }, 850);

    return () => {
      if (debounceTimerRef.current !== null) {
        window.clearTimeout(debounceTimerRef.current);
      }
    };
  }, [
    categoryId,
    category.name,
    fromUnit,
    toUnit,
    output.isValid,
    output.numericInput,
    output.rawResult,
    output.formattedResult,
    precision,
    onRecordHistory,
  ]);

  const selectCategory = useCallback((nextCategoryId: CategoryId) => {
    const nextCat = getCategory(nextCategoryId);
    setCategoryId(nextCategoryId);
    setFromUnitId(nextCat.defaultFromUnitId);
    setToUnitId(nextCat.defaultToUnitId);
    if (nextCategoryId !== 'temperature') {
      // If current input is negative when switching away from temperature, reset to 1
      setRawInput((prev) => {
        const parsed = Number(prev.trim());
        if (prev.trim() === '' || (!Number.isNaN(parsed) && parsed < 0)) {
          return '1';
        }
        return prev;
      });
    }
  }, []);

  const swapUnits = useCallback(() => {
    setFromUnitId(toUnit.id);
    setToUnitId(fromUnit.id);
  }, [fromUnit.id, toUnit.id]);

  const clearInput = useCallback(() => {
    setRawInput('');
  }, []);

  const resetConverter = useCallback(() => {
    const cat = getCategory(categoryId);
    setFromUnitId(cat.defaultFromUnitId);
    setToUnitId(cat.defaultToUnitId);
    setRawInput('1');
  }, [categoryId]);

  const loadFromHistory = useCallback((entry: HistoryEntry) => {
    lastRecordedSigRef.current = buildHistorySignature({
      categoryId: entry.categoryId,
      fromUnitId: entry.fromUnitId,
      toUnitId: entry.toUnitId,
      inputValue: entry.inputValue,
    });
    setCategoryId(entry.categoryId);
    setFromUnitId(entry.fromUnitId);
    setToUnitId(entry.toUnitId);
    setRawInput(String(entry.inputValue));
  }, []);

  const loadFromFavourite = useCallback((fav: FavouriteEntry) => {
    setCategoryId(fav.categoryId);
    setFromUnitId(fav.fromUnitId);
    setToUnitId(fav.toUnitId);
    setRawInput((prev) => {
      if (prev.trim() === '') return '1';
      const parsed = Number(prev.trim());
      if (fav.categoryId !== 'temperature' && !Number.isNaN(parsed) && parsed < 0) {
        return '1';
      }
      return prev;
    });
  }, []);

  return {
    category,
    categoryId,
    fromUnit,
    toUnit,
    rawInput,
    output,
    setRawInput,
    setFromUnitId,
    setToUnitId,
    selectCategory,
    swapUnits,
    clearInput,
    resetConverter,
    loadFromHistory,
    loadFromFavourite,
  };
}
