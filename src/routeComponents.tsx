import type { ComponentType } from 'react'
import { SERVICES, type ServiceSlug } from './content/services'
import ServicesIndex from './pages/ServicesIndex'
import ServicePage from './pages/ServicePage'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import PlaceholderPage from './pages/PlaceholderPage'
import type { RouteId } from './routes'

export const ROUTE_COMPONENTS: Record<RouteId, ComponentType> = {
  home: Home,
  about: () => <PlaceholderPage navKey="about" />,
  certificates: () => <PlaceholderPage navKey="certificates" />,
  services: ServicesIndex,
  faq: () => <PlaceholderPage navKey="faq" />,
  contact: () => <PlaceholderPage navKey="contact" />,
  'book-meeting': () => <PlaceholderPage navKey="bookMeeting" />,
  notFound: NotFound,
  ...(Object.fromEntries(
    SERVICES.map((svc) => [`service-${svc.slug}`, () => <ServicePage slug={svc.slug} />]),
  ) as unknown as Record<`service-${ServiceSlug}`, ComponentType>),
}
