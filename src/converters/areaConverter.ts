import type { CategoryDefinition } from '../types/category';

export const areaCategory: CategoryDefinition = {
  id: 'area',
  name: 'Area',
  shortName: 'Area',
  description: 'Metric, architectural, land survey, and imperial surface areas.',
  baseUnitId: 'm2',
  allowNegative: false,
  defaultFromUnitId: 'ha',
  defaultToUnitId: 'ac',
  methodologyNote:
    'Uses square meter (m²) as the base unit. Derived from exact linear factors: 1 ha = 10,000 m², 1 ac = 4,046.8564224 m², 1 ft² = 0.09290304 m².',
  units: [
    { id: 'mm2', name: 'Square Millimeter', pluralName: 'Square Millimeters', symbol: 'mm²', toBaseFactor: 1e-6, note: 'Metric' },
    { id: 'cm2', name: 'Square Centimeter', pluralName: 'Square Centimeters', symbol: 'cm²', toBaseFactor: 1e-4, note: 'Metric' },
    { id: 'm2', name: 'Square Meter', pluralName: 'Square Meters', symbol: 'm²', toBaseFactor: 1, note: 'SI Derived' },
    { id: 'km2', name: 'Square Kilometer', pluralName: 'Square Kilometers', symbol: 'km²', toBaseFactor: 1e6, note: 'Metric' },
    { id: 'ha', name: 'Hectare', pluralName: 'Hectares', symbol: 'ha', toBaseFactor: 10000, note: 'Metric Land' },
    { id: 'ac', name: 'Acre', pluralName: 'Acres', symbol: 'ac', toBaseFactor: 4046.8564224, note: 'International Land' },
    { id: 'in2', name: 'Square Inch', pluralName: 'Square Inches', symbol: 'in²', toBaseFactor: 0.00064516, note: 'Imperial / US' },
    { id: 'ft2', name: 'Square Foot', pluralName: 'Square Feet', symbol: 'ft²', toBaseFactor: 0.09290304, note: 'Imperial / US' },
    { id: 'yd2', name: 'Square Yard', pluralName: 'Square Yards', symbol: 'yd²', toBaseFactor: 0.83612736, note: 'Imperial / US' },
    { id: 'mi2', name: 'Square Mile', pluralName: 'Square Miles', symbol: 'mi²', toBaseFactor: 2589988.110336, note: 'Imperial / US' },
  ],
};
