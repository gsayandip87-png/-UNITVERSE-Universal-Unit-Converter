import type { CategoryDefinition } from '../types/category';

export const speedCategory: CategoryDefinition = {
  id: 'speed',
  name: 'Speed',
  shortName: 'Speed',
  description: 'Velocity units for road, aviation, marine, and physics.',
  baseUnitId: 'm_s',
  allowNegative: false,
  defaultFromUnitId: 'km_h',
  defaultToUnitId: 'mph',
  methodologyNote:
    'Uses meters per second (m/s) as the base unit. 1 km/h = 1/3.6 m/s, 1 mph = 0.44704 m/s, 1 knot = 1,852/3,600 m/s, and 1 ft/s = 0.3048 m/s.',
  units: [
    { id: 'm_s', name: 'Meter per second', pluralName: 'Meters per second', symbol: 'm/s', toBaseFactor: 1, note: 'SI Derived' },
    { id: 'km_h', name: 'Kilometer per hour', pluralName: 'Kilometers per hour', symbol: 'km/h', toBaseFactor: 1 / 3.6, note: 'Metric' },
    { id: 'mph', name: 'Mile per hour', pluralName: 'Miles per hour', symbol: 'mph', toBaseFactor: 0.44704, note: 'Imperial / US' },
    { id: 'ft_s', name: 'Foot per second', pluralName: 'Feet per second', symbol: 'ft/s', toBaseFactor: 0.3048, note: 'Imperial / US' },
    { id: 'kn', name: 'Knot', pluralName: 'Knots', symbol: 'kn', toBaseFactor: 1852 / 3600, note: 'Nautical (1 nmi/h)' },
    { id: 'cm_s', name: 'Centimeter per second', pluralName: 'Centimeters per second', symbol: 'cm/s', toBaseFactor: 0.01, note: 'CGS' },
  ],
};
