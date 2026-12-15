import type { ComponentType } from 'react'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import type { RouteId } from './routes'

export const ROUTE_COMPONENTS: Record<RouteId, ComponentType> = {
  home: Home,
  notFound: NotFound,
}
