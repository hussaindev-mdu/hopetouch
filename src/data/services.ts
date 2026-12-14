import {
  Bike,
  Forklift,
  HandHelping,
  HardHat,
  SprayCan,
  Truck,
  Users,
  Warehouse,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { images } from './images'

export type ServiceId =
  | 'manpower'
  | 'cleaning'
  | 'construction'
  | 'warehouse'
  | 'loading'
  | 'helpers'
  | 'drivers'
  | 'riders'
  | 'maintenance'

export interface ServiceMeta {
  id: ServiceId
  icon: LucideIcon
  /** Profile photograph, when one exists. Services without one render as icon tiles. */
  image?: string
  /** Layout span on the 12-column services grid. */
  span: 3 | 4 | 5 | 7
}

/** Order matches the grid layout: two wide, three image tiles, four icon tiles. */
export const services: ServiceMeta[] = [
  { id: 'manpower', icon: Users, image: images.professionals, span: 7 },
  { id: 'cleaning', icon: SprayCan, image: images.cleaning, span: 5 },
  { id: 'construction', icon: HardHat, image: images.construction, span: 4 },
  { id: 'warehouse', icon: Warehouse, image: images.warehouse, span: 4 },
  { id: 'loading', icon: Forklift, image: images.loading, span: 4 },
  { id: 'helpers', icon: HandHelping, span: 3 },
  { id: 'drivers', icon: Truck, span: 3 },
  { id: 'riders', icon: Bike, span: 3 },
  { id: 'maintenance', icon: Wrench, span: 3 },
]
