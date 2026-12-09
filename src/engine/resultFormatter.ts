import type { PrecisionMode } from '../types/unit';

export interface FormattedNumberResult {
  text: string;
  usedScientificNotation: boolean;
}

function normalizeZero(value: number): number {
  return Math.abs(value) === 0 ? 0 : value;
}

/**
 * Strips IEEE-754 floating-point tail artifacts (e.g., 2.5399999999999996 -> 2.54)
 * while preserving 12 significant digits of mathematical precision.
 */
export function cleanFloatingNoise(value: number): number {
  if (!Number.isFinite(value) || value === 0) return 0;
  return Number(value.toPrecision(12));
}

function formatScientific(value: number, fractionDigits: number, trimZeros: boolean): string {
  const exp = value.toExponential(fractionDigits);
  if (!trimZeros) return exp;
  const [mantissa, exponent] = exp.split('e');
  const cleanedMantissa = mantissa.replace(/\.?0+$/, '');
  return `${cleanedMantissa}e${exponent}`;
}

export function formatConvertedNumber(
  value: number,
  precision: PrecisionMode
): FormattedNumberResult {
  const safeVal = normalizeZero(value);
  if (!Number.isFinite(safeVal)) {
    return { text: 'Overflow', usedScientificNotation: false };
  }

  const cleaned = cleanFloatingNoise(safeVal);
  const absVal = Math.abs(cleaned);

  if (cleaned === 0) {
    if (precision === 'auto') {
      return { text: '0', usedScientificNotation: false };
    }
    return {
      text: new Intl.NumberFormat('en-US', {
        minimumFractionDigits: precision,
        maximumFractionDigits: precision,
      }).format(0),
      usedScientificNotation: false,
    };
  }

  if (precision === 'auto') {
    if (absVal >= 1e12 || absVal < 1e-6) {
      return {
        text: formatScientific(cleaned, 6, true),
        usedScientificNotation: true,
      };
    }

    const maxDigits = absVal >= 1000 ? 6 : absVal >= 1 ? 8 : 10;
    const formatted = new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: maxDigits,
    }).format(cleaned);

    return {
      text: formatted,
      usedScientificNotation: false,
    };
  }

  // Fixed precision mode (2, 4, 6, 8)
  const underflowThreshold = Math.pow(10, -precision);
  if (absVal >= 1e15 || absVal < underflowThreshold) {
    return {
      text: formatScientific(cleaned, precision, false),
      usedScientificNotation: true,
    };
  }

  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: precision,
    maximumFractionDigits: precision,
  }).format(cleaned);

  return {
    text: formatted,
    usedScientificNotation: false,
  };
}

export function formatInputNumber(value: number): string {
  const safeVal = normalizeZero(value);
  const absVal = Math.abs(safeVal);
  if (safeVal === 0) return '0';
  if (absVal >= 1e12 || absVal < 1e-6) {
    return formatScientific(safeVal, 8, true);
  }
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 10,
  }).format(safeVal);
}
