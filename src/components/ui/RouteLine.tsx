import { Plane } from 'lucide-react'

/** Animated dashed route that links Bangladesh to Saudi Arabia. Decorative. */
export function RouteLine({ className = '' }: { className?: string }) {
  return (
    <span className={`route-line ${className}`} aria-hidden="true">
      <span className="route-line__dot route-line__dot--bd" />
      <span className="route-line__track" />
      <Plane className="route-line__plane" size={16} />
      <span className="route-line__dot" />
    </span>
  )
}
