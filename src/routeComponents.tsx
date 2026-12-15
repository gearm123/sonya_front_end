import type { ComponentType } from 'react'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import PlaceholderPage from './pages/PlaceholderPage'
import type { RouteId } from './routes'

export const ROUTE_COMPONENTS: Record<RouteId, ComponentType> = {
  home: Home,
  about: () => <PlaceholderPage navKey="about" />,
  certificates: () => <PlaceholderPage navKey="certificates" />,
  services: () => <PlaceholderPage navKey="services" />,
  faq: () => <PlaceholderPage navKey="faq" />,
  contact: () => <PlaceholderPage navKey="contact" />,
  'book-meeting': () => <PlaceholderPage navKey="bookMeeting" />,
  notFound: NotFound,
}
