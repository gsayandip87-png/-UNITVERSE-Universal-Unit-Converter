import type { CategoryId, UnitDefinition } from './unit';

export interface CategoryDefinition {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  baseUnitId: string;
  allowNegative: boolean;
  units: UnitDefinition[];
  defaultFromUnitId: string;
  defaultToUnitId: string;
  methodologyNote: string;
}
