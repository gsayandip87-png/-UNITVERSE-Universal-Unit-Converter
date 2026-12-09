import type { CategoryDefinition } from '../types/category';

// 1 average Gregorian year = 365.2425 days = 31,556,952 seconds
const AVG_GREGORIAN_YEAR_SECONDS = 365.2425 * 86400;
// 1 average month = 1/12 of an average Gregorian year = 2,629,746 seconds
const AVG_MONTH_SECONDS = AVG_GREGORIAN_YEAR_SECONDS / 12;

export const timeCategory: CategoryDefinition = {
  id: 'time',
  name: 'Time',
  shortName: 'Time',
  description: 'Milliseconds through days, weeks, and average calendar durations.',
  baseUnitId: 's',
  allowNegative: false,
  defaultFromUnitId: 'h',
  defaultToUnitId: 's',
  methodologyNote:
    'Uses the second (s) as the SI base unit. Month and Year represent average-duration conversions based on the Gregorian cycle (1 avg year = 365.2425 days; 1 avg month = 1/12 avg year), not exact calendar-date intervals.',
  units: [
    { id: 'ms', name: 'Millisecond', pluralName: 'Milliseconds', symbol: 'ms', toBaseFactor: 0.001, note: 'SI' },
    { id: 's', name: 'Second', pluralName: 'Seconds', symbol: 's', toBaseFactor: 1, note: 'SI Base' },
    { id: 'min', name: 'Minute', pluralName: 'Minutes', symbol: 'min', toBaseFactor: 60, note: '60 s' },
    { id: 'h', name: 'Hour', pluralName: 'Hours', symbol: 'h', toBaseFactor: 3600, note: '3,600 s' },
    { id: 'd', name: 'Day', pluralName: 'Days', symbol: 'd', toBaseFactor: 86400, note: '86,400 s' },
    { id: 'wk', name: 'Week', pluralName: 'Weeks', symbol: 'wk', toBaseFactor: 604800, note: '7 days' },
    {
      id: 'mo',
      name: 'Month (Avg. Duration)',
      pluralName: 'Months (Avg. Duration)',
      symbol: 'mo',
      toBaseFactor: AVG_MONTH_SECONDS,
      note: 'Avg. 1/12 Gregorian yr',
    },
    {
      id: 'yr',
      name: 'Year (Avg. Gregorian)',
      pluralName: 'Years (Avg. Gregorian)',
      symbol: 'yr',
      toBaseFactor: AVG_GREGORIAN_YEAR_SECONDS,
      note: 'Avg. 365.2425 days',
    },
  ],
};
