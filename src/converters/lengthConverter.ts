import type { CategoryDefinition } from '../types/category';

export const lengthCategory: CategoryDefinition = {
  id: 'length',
  name: 'Length',
  shortName: 'Length',
  description: 'Metric, imperial, nautical, and microscopic distance units.',
  baseUnitId: 'm',
  allowNegative: false,
  defaultFromUnitId: 'km',
  defaultToUnitId: 'mi',
  methodologyNote:
    'Uses the international meter (m) as the base unit. Exact SI prefixes and international yard/pound definitions apply (1 in = 0.0254 m, 1 mi = 1,609.344 m, 1 nmi = 1,852 m).',
  units: [
    { id: 'nm', name: 'Nanometer', pluralName: 'Nanometers', symbol: 'nm', toBaseFactor: 1e-9, note: 'SI' },
    { id: 'um', name: 'Micrometer', pluralName: 'Micrometers', symbol: 'µm', toBaseFactor: 1e-6, note: 'SI' },
    { id: 'mm', name: 'Millimeter', pluralName: 'Millimeters', symbol: 'mm', toBaseFactor: 0.001, note: 'SI' },
    { id: 'cm', name: 'Centimeter', pluralName: 'Centimeters', symbol: 'cm', toBaseFactor: 0.01, note: 'SI' },
    { id: 'm', name: 'Meter', pluralName: 'Meters', symbol: 'm', toBaseFactor: 1, note: 'SI Base' },
    { id: 'km', name: 'Kilometer', pluralName: 'Kilometers', symbol: 'km', toBaseFactor: 1000, note: 'SI' },
    { id: 'in', name: 'Inch', pluralName: 'Inches', symbol: 'in', toBaseFactor: 0.0254, note: 'Imperial / US' },
    { id: 'ft', name: 'Foot', pluralName: 'Feet', symbol: 'ft', toBaseFactor: 0.3048, note: 'Imperial / US' },
    { id: 'yd', name: 'Yard', pluralName: 'Yards', symbol: 'yd', toBaseFactor: 0.9144, note: 'Imperial / US' },
    { id: 'mi', name: 'Mile', pluralName: 'Miles', symbol: 'mi', toBaseFactor: 1609.344, note: 'International' },
    { id: 'nmi', name: 'Nautical Mile', pluralName: 'Nautical Miles', symbol: 'nmi', toBaseFactor: 1852, note: 'Maritime / Aviation' },
  ],
};
