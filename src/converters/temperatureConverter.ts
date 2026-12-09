import type { CategoryDefinition } from '../types/category';

export const ABSOLUTE_ZERO_CELSIUS = -273.15;
export const ABSOLUTE_ZERO_FAHRENHEIT = -459.67;
export const ABSOLUTE_ZERO_KELVIN = 0;

export const temperatureCategory: CategoryDefinition = {
  id: 'temperature',
  name: 'Temperature',
  shortName: 'Temperature',
  description: 'Celsius, Fahrenheit, and Kelvin thermal scales with absolute-zero validation.',
  baseUnitId: 'c',
  allowNegative: true,
  defaultFromUnitId: 'c',
  defaultToUnitId: 'f',
  methodologyNote:
    'Uses dedicated offset formulas rather than linear scaling: °F = (°C × 9/5) + 32 and K = °C + 273.15. Enforces absolute zero limits (−273.15 °C, −459.67 °F, 0 K).',
  units: [
    {
      id: 'c',
      name: 'Celsius',
      pluralName: 'Celsius',
      symbol: '°C',
      toBase: (value: number) => value,
      fromBase: (celsius: number) => celsius,
      note: 'Metric Scale',
    },
    {
      id: 'f',
      name: 'Fahrenheit',
      pluralName: 'Fahrenheit',
      symbol: '°F',
      toBase: (fahrenheit: number) => ((fahrenheit - 32) * 5) / 9,
      fromBase: (celsius: number) => (celsius * 9) / 5 + 32,
      note: 'US Customary',
    },
    {
      id: 'k',
      name: 'Kelvin',
      pluralName: 'Kelvin',
      symbol: 'K',
      toBase: (kelvin: number) => kelvin - 273.15,
      fromBase: (celsius: number) => celsius + 273.15,
      note: 'SI Thermodynamic',
    },
  ],
};
