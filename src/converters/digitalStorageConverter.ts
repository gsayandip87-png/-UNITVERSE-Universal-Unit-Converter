import type { CategoryDefinition } from '../types/category';

export const digitalStorageCategory: CategoryDefinition = {
  id: 'digitalStorage',
  name: 'Digital Storage',
  shortName: 'Storage',
  description: 'Bits, decimal SI bytes (KB–TB), and binary IEC units (KiB–TiB).',
  baseUnitId: 'B',
  allowNegative: false,
  defaultFromUnitId: 'GB',
  defaultToUnitId: 'GiB',
  methodologyNote:
    'Uses the byte (B, 8 bits) as the base unit. Strictly separates decimal SI prefixes (1 KB = 1,000 B, 1 Kb = 1,000 bits) from binary IEC prefixes (1 KiB = 1,024 B).',
  units: [
    { id: 'b', name: 'Bit', pluralName: 'Bits', symbol: 'b', toBaseFactor: 0.125, note: '1/8 Byte' },
    { id: 'B', name: 'Byte', pluralName: 'Bytes', symbol: 'B', toBaseFactor: 1, note: 'Base (8 bits)' },
    { id: 'Kb', name: 'Kilobit', pluralName: 'Kilobits', symbol: 'Kb', toBaseFactor: 125, note: 'SI Decimal (10³ b)' },
    { id: 'Mb', name: 'Megabit', pluralName: 'Megabits', symbol: 'Mb', toBaseFactor: 125000, note: 'SI Decimal (10⁶ b)' },
    { id: 'Gb', name: 'Gigabit', pluralName: 'Gigabits', symbol: 'Gb', toBaseFactor: 125000000, note: 'SI Decimal (10⁹ b)' },
    { id: 'Tb', name: 'Terabit', pluralName: 'Terabits', symbol: 'Tb', toBaseFactor: 125000000000, note: 'SI Decimal (10¹² b)' },
    { id: 'KB', name: 'Kilobyte', pluralName: 'Kilobytes', symbol: 'KB', toBaseFactor: 1000, note: 'SI Decimal (10³ B)' },
    { id: 'MB', name: 'Megabyte', pluralName: 'Megabytes', symbol: 'MB', toBaseFactor: 1000000, note: 'SI Decimal (10⁶ B)' },
    { id: 'GB', name: 'Gigabyte', pluralName: 'Gigabytes', symbol: 'GB', toBaseFactor: 1000000000, note: 'SI Decimal (10⁹ B)' },
    { id: 'TB', name: 'Terabyte', pluralName: 'Terabytes', symbol: 'TB', toBaseFactor: 1000000000000, note: 'SI Decimal (10¹² B)' },
    { id: 'KiB', name: 'Kibibyte', pluralName: 'Kibibytes', symbol: 'KiB', toBaseFactor: 1024, note: 'IEC Binary (2¹⁰ B)' },
    { id: 'MiB', name: 'Mebibyte', pluralName: 'Mebibytes', symbol: 'MiB', toBaseFactor: 1048576, note: 'IEC Binary (2²⁰ B)' },
    { id: 'GiB', name: 'Gibibyte', pluralName: 'Gibibytes', symbol: 'GiB', toBaseFactor: 1073741824, note: 'IEC Binary (2³⁰ B)' },
    { id: 'TiB', name: 'Tebibyte', pluralName: 'Tebibytes', symbol: 'TiB', toBaseFactor: 1099511627776, note: 'IEC Binary (2⁴⁰ B)' },
  ],
};
