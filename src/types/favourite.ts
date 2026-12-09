import type { CategoryId } from './unit';

export interface FavouriteEntry {
  id: string;
  label: string;
  categoryId: CategoryId;
  fromUnitId: string;
  toUnitId: string;
  createdAt: number;
}
