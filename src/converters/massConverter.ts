import type { CategoryDefinition } from '../types/category';

export const massCategory: CategoryDefinition = {
  id: 'mass',
  name: 'Weight & Mass',
  shortName: 'Mass',
  description: 'Metric, avoirdupois, and ton mass measurements.',
  baseUnitId: 'kg',
  allowNegative: false,
  defaultFromUnitId: 'kg',
  defaultToUnitId: 'lb',
  methodologyNote:
    'Uses the kilogram (kg) as the internal base unit of mass (distinct from weight force measured in newtons). Exact avoirdupois relationships apply (1 lb = 0.45359237 kg).',
  units: [
    { id: 'ug', name: 'Microgram', pluralName: 'Micrograms', symbol: 'µg', toBaseFactor: 1e-9, note: 'Metric Mass' },
    { id: 'mg', name: 'Milligram', pluralName: 'Milligrams', symbol: 'mg', toBaseFactor: 1e-6, note: 'Metric Mass' },
    { id: 'g', name: 'Gram', pluralName: 'Grams', symbol: 'g', toBaseFactor: 0.001, note: 'Metric Mass' },
    { id: 'kg', name: 'Kilogram', pluralName: 'Kilograms', symbol: 'kg', toBaseFactor: 1, note: 'SI Base Mass' },
    { id: 't', name: 'Metric Ton', pluralName: 'Metric Tons', symbol: 't', toBaseFactor: 1000, note: 'Metric Mass' },
    { id: 'oz', name: 'Ounce', pluralName: 'Ounces', symbol: 'oz', toBaseFactor: 0.028349523125, note: 'Avoirdupois Mass' },
    { id: 'lb', name: 'Pound', pluralName: 'Pounds', symbol: 'lb', toBaseFactor: 0.45359237, note: 'Avoirdupois Mass' },
    { id: 'st', name: 'Stone', pluralName: 'Stones', symbol: 'st', toBaseFactor: 6.35029318, note: 'Imperial Mass' },
    { id: 'us_ton', name: 'US Short Ton', pluralName: 'US Short Tons', symbol: 'US ton', toBaseFactor: 907.18474, note: '2,000 lb' },
    { id: 'uk_ton', name: 'Imperial Long Ton', pluralName: 'Imperial Long Tons', symbol: 'long ton', toBaseFactor: 1016.0469088, note: '2,240 lb' },
  ],
};
