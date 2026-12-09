import type { CategoryDefinition } from '../types/category';

export const volumeCategory: CategoryDefinition = {
  id: 'volume',
  name: 'Volume',
  shortName: 'Volume',
  description: 'Metric liters, cubic measures, and US customary liquid capacities.',
  baseUnitId: 'm3',
  allowNegative: false,
  defaultFromUnitId: 'l',
  defaultToUnitId: 'us_gal',
  methodologyNote:
    'Uses cubic meter (m³) as the base unit. Liquid customary units are strictly US Customary (not Imperial): 1 US gallon = 3.785411784 L = 0.003785411784 m³.',
  units: [
    { id: 'mm3', name: 'Cubic Millimeter', pluralName: 'Cubic Millimeters', symbol: 'mm³', toBaseFactor: 1e-9, note: 'Metric' },
    { id: 'cm3', name: 'Cubic Centimeter', pluralName: 'Cubic Centimeters', symbol: 'cm³', toBaseFactor: 1e-6, note: 'Metric' },
    { id: 'ml', name: 'Milliliter', pluralName: 'Milliliters', symbol: 'mL', toBaseFactor: 1e-6, note: 'Metric' },
    { id: 'l', name: 'Liter', pluralName: 'Liters', symbol: 'L', toBaseFactor: 0.001, note: 'Metric' },
    { id: 'm3', name: 'Cubic Meter', pluralName: 'Cubic Meters', symbol: 'm³', toBaseFactor: 1, note: 'SI Derived' },
    { id: 'us_tsp', name: 'US Teaspoon', pluralName: 'US Teaspoons', symbol: 'US tsp', toBaseFactor: 0.00000492892159375, note: 'US Customary' },
    { id: 'us_tbsp', name: 'US Tablespoon', pluralName: 'US Tablespoons', symbol: 'US tbsp', toBaseFactor: 0.00001478676478125, note: 'US Customary' },
    { id: 'us_fl_oz', name: 'US Fluid Ounce', pluralName: 'US Fluid Ounces', symbol: 'US fl oz', toBaseFactor: 0.0000295735295625, note: 'US Customary' },
    { id: 'us_cup', name: 'US Cup', pluralName: 'US Cups', symbol: 'US cup', toBaseFactor: 0.0002365882365, note: 'US Customary' },
    { id: 'us_pt', name: 'US Pint', pluralName: 'US Pints', symbol: 'US pt', toBaseFactor: 0.000473176473, note: 'US Customary' },
    { id: 'us_qt', name: 'US Quart', pluralName: 'US Quarts', symbol: 'US qt', toBaseFactor: 0.000946352946, note: 'US Customary' },
    { id: 'us_gal', name: 'US Gallon', pluralName: 'US Gallons', symbol: 'US gal', toBaseFactor: 0.003785411784, note: 'US Customary' },
    { id: 'in3', name: 'Cubic Inch', pluralName: 'Cubic Inches', symbol: 'in³', toBaseFactor: 0.000016387064, note: 'Imperial / US' },
    { id: 'ft3', name: 'Cubic Foot', pluralName: 'Cubic Feet', symbol: 'ft³', toBaseFactor: 0.028316846592, note: 'Imperial / US' },
  ],
};
