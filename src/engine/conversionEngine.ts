import type { ConversionOutput } from '../types/conversion';
import type { CategoryId, PrecisionMode, UnitDefinition } from '../types/unit';
import { validateConversionInput } from './conversionValidation';
import { formatConvertedNumber, formatInputNumber } from './resultFormatter';
import { getCategory, getUnit } from './unitRegistry';

function getUnitLabelForValue(unit: UnitDefinition, numericValue: number): string {
  return Math.abs(numericValue) === 1 ? unit.name : unit.pluralName;
}

export function convertUnits(
  rawInput: string,
  categoryId: CategoryId,
  fromUnitId: string,
  toUnitId: string,
  precision: PrecisionMode
): ConversionOutput {
  const category = getCategory(categoryId);
  const fromUnit = getUnit(categoryId, fromUnitId) ?? category.units[0];
  const toUnit = getUnit(categoryId, toUnitId) ?? category.units[1] ?? category.units[0];

  const validation = validateConversionInput(rawInput, category, fromUnit.id);

  if (!validation.isValid || validation.numericValue === null) {
    return {
      isValid: false,
      isEmpty: validation.isEmpty,
      errorMessage: validation.errorMessage,
      rawInput,
      numericInput: null,
      rawResult: null,
      formattedResult: '',
      formattedInput: '',
      compactExpression: '',
      fullExpression: '',
      usedScientificNotation: false,
    };
  }

  const inputNum = validation.numericValue;
  let rawResult: number;

  if (fromUnit.id === toUnit.id) {
    rawResult = inputNum;
  } else {
    let baseValue: number;
    if (fromUnit.toBase) {
      baseValue = fromUnit.toBase(inputNum);
    } else if (typeof fromUnit.toBaseFactor === 'number') {
      baseValue = inputNum * fromUnit.toBaseFactor;
    } else {
      throw new Error(`Missing conversion factor for unit "${fromUnit.id}"`);
    }

    if (!Number.isFinite(baseValue)) {
      return {
        isValid: false,
        isEmpty: false,
        errorMessage: 'Intermediate value overflowed finite numeric bounds.',
        rawInput,
        numericInput: inputNum,
        rawResult: null,
        formattedResult: '',
        formattedInput: '',
        compactExpression: '',
        fullExpression: '',
        usedScientificNotation: false,
      };
    }

    if (toUnit.fromBase) {
      rawResult = toUnit.fromBase(baseValue);
    } else if (typeof toUnit.toBaseFactor === 'number' && toUnit.toBaseFactor !== 0) {
      rawResult = baseValue / toUnit.toBaseFactor;
    } else {
      throw new Error(`Invalid target conversion factor for unit "${toUnit.id}"`);
    }
  }

  if (!Number.isFinite(rawResult)) {
    return {
      isValid: false,
      isEmpty: false,
      errorMessage: 'Converted result exceeded finite numeric bounds.',
      rawInput,
      numericInput: inputNum,
      rawResult: null,
      formattedResult: '',
      formattedInput: '',
      compactExpression: '',
      fullExpression: '',
      usedScientificNotation: false,
    };
  }

  const formattedInput = formatInputNumber(inputNum);
  const { text: formattedResult, usedScientificNotation } = formatConvertedNumber(
    rawResult,
    precision
  );

  const compactExpression = `${formattedInput} ${fromUnit.symbol} = ${formattedResult} ${toUnit.symbol}`;
  const fullExpression = `${formattedInput} ${getUnitLabelForValue(
    fromUnit,
    inputNum
  )} = ${formattedResult} ${getUnitLabelForValue(toUnit, rawResult)}`;

  return {
    isValid: true,
    isEmpty: false,
    errorMessage: null,
    rawInput,
    numericInput: inputNum,
    rawResult,
    formattedResult,
    formattedInput,
    compactExpression,
    fullExpression,
    usedScientificNotation,
  };
}
