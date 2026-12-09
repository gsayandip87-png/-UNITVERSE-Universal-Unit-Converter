import {
  Clock,
  FlaskConical,
  Gauge,
  HardDrive,
  Ruler,
  Square,
  Thermometer,
  Weight,
  type LucideIcon,
} from 'lucide-react';
import type { CategoryId } from '../types/unit';

export const CATEGORY_ICONS: Record<CategoryId, LucideIcon> = {
  length: Ruler,
  mass: Weight,
  temperature: Thermometer,
  speed: Gauge,
  area: Square,
  volume: FlaskConical,
  time: Clock,
  digitalStorage: HardDrive,
};

export function CategoryIcon({
  categoryId,
  className = 'w-5 h-5',
}: {
  categoryId: CategoryId;
  className?: string;
}) {
  const Icon = CATEGORY_ICONS[categoryId] ?? Ruler;
  return <Icon className={className} aria-hidden="true" />;
}
