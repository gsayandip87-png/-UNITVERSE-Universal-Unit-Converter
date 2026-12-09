export type CategoryId =
  | 'length'
  | 'mass'
  | 'temperature'
  | 'speed'
  | 'area'
  | 'volume'
  | 'time'
  | 'digitalStorage';

export type PrecisionMode = 'auto' | 2 | 4 | 6 | 8;

export interface UnitDefinition {
  id: string;
  name: string;
  pluralName: string;
  symbol: string;
  /** Factor to convert 1 unit into the category's base unit (for linear units). */
  toBaseFactor?: number;
  /** Optional custom converter to the category's base unit (e.g. temperature). */
  toBase?: (value: number) => number;
  /** Optional custom converter from the category's base unit (e.g. temperature). */
  fromBase?: (baseValue: number) => number;
  /** Optional system classification or clarifying note (e.g. "SI Decimal", "IEC Binary", "US Customary"). */
  note?: string;
}
