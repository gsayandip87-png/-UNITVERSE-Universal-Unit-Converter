import {
  ABSOLUTE_ZERO_CELSIUS,
  ABSOLUTE_ZERO_FAHRENHEIT,
  ABSOLUTE_ZERO_KELVIN,
} from '../converters/temperatureConverter';
import type { CategoryDefinition } from '../types/category';
import type { ValidationResult } from '../types/conversion';

const PLAIN_NUMBER_REGEX = /^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/;
const GROUPED_NUMBER_REGEX = /^[+-]?\d{1,3}(,\d{3})+(\.\d*)?$/;
const MAX_SAFE_MAGNITUDE = 1e100;

export function validateConversionInput(
  rawInput: string,
  category: CategoryDefinition,
  fromUnitId: string
): ValidationResult {
  const trimmed = rawInput.trim();

  if (trimmed === '') {
    return {
      isValid: false,
      isEmpty: true,
      numericValue: null,
      errorMessage: null,
    };
  }

  let normalized = trimmed;
  if (GROUPED_NUMBER_REGEX.test(trimmed)) {
    normalized = trimmed.replace(/,/g, '');
  }

  if (!PLAIN_NUMBER_REGEX.test(normalized)) {
    return {
      isValid: false,
      isEmpty: false,
      numericValue: null,
      errorMessage: 'Enter a valid number (decimals and scientific notation like 1.5e4 are supported).',
    };
  }

  const parsed = Number(normalized);

  if (Number.isNaN(parsed) || !Number.isFinite(parsed)) {
    return {
      isValid: false,
      isEmpty: false,
      numericValue: null,
      errorMessage: 'Value must be a finite number within calculable range.',
    };
  }

  if (Math.abs(parsed) > MAX_SAFE_MAGNITUDE) {
    return {
      isValid: false,
      isEmpty: false,
      numericValue: null,
      errorMessage: 'Value exceeds the supported calculation magnitude (1e100).',
    };
  }

  if (category.id === 'temperature') {
    if (fromUnitId === 'c' && parsed < ABSOLUTE_ZERO_CELSIUS) {
      return {
        isValid: false,
        isEmpty: false,
        numericValue: null,
        errorMessage: 'Celsius temperature cannot be below absolute zero (−273.15 °C).',
      };
    }
    if (fromUnitId === 'f' && parsed < ABSOLUTE_ZERO_FAHRENHEIT) {
      return {
        isValid: false,
        isEmpty: false,
        numericValue: null,
        errorMessage: 'Fahrenheit temperature cannot be below absolute zero (−459.67 °F).',
      };
    }
    if (fromUnitId === 'k' && parsed < ABSOLUTE_ZERO_KELVIN) {
      return {
        isValid: false,
        isEmpty: false,
        numericValue: null,
        errorMessage: 'Kelvin temperature cannot be below absolute zero (0 K).',
      };
    }
  } else if (!category.allowNegative && parsed < 0) {
    return {
      isValid: false,
      isEmpty: false,
      numericValue: null,
      errorMessage: `${category.name} values cannot be negative.`,
    };
  }

  return {
    isValid: true,
    isEmpty: false,
    numericValue: Object.is(parsed, -0) ? 0 : parsed,
    errorMessage: null,
  };
}
