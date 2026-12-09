import { areaCategory } from '../converters/areaConverter';
import { digitalStorageCategory } from '../converters/digitalStorageConverter';
import { lengthCategory } from '../converters/lengthConverter';
import { massCategory } from '../converters/massConverter';
import { speedCategory } from '../converters/speedConverter';
import { temperatureCategory } from '../converters/temperatureConverter';
import { timeCategory } from '../converters/timeConverter';
import { volumeCategory } from '../converters/volumeConverter';
import type { CategoryDefinition } from '../types/category';
import type { CategoryId, UnitDefinition } from '../types/unit';

export const CATEGORIES: CategoryDefinition[] = [
  lengthCategory,
  massCategory,
  temperatureCategory,
  speedCategory,
  areaCategory,
  volumeCategory,
  timeCategory,
  digitalStorageCategory,
];

export const CATEGORY_MAP: Record<CategoryId, CategoryDefinition> = {
  length: lengthCategory,
  mass: massCategory,
  temperature: temperatureCategory,
  speed: speedCategory,
  area: areaCategory,
  volume: volumeCategory,
  time: timeCategory,
  digitalStorage: digitalStorageCategory,
};

export function getCategory(categoryId: CategoryId): CategoryDefinition {
  return CATEGORY_MAP[categoryId] ?? lengthCategory;
}

export function getUnit(categoryId: CategoryId, unitId: string): UnitDefinition | undefined {
  const category = getCategory(categoryId);
  return category.units.find((u) => u.id === unitId);
}
