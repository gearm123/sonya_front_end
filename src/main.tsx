import { type RouteObject } from 'react-router-dom'
import { ViteReactSSG } from 'vite-react-ssg'
import './index.css'
import Layout from './components/Layout'
import { LanguageProvider } from './context/LanguageContext'
import { SUPPORTED_LOCALES } from './i18n/locales'
import NotFound from './pages/NotFound'
import { ROUTE_COMPONENTS } from './routeComponents'
import { ROUTE_LIST, routePattern } from './routes'

function Root() {
  return (
    <LanguageProvider>
      <Layout />
    </LanguageProvider>
  )
}

const pages: RouteObject[] = ROUTE_LIST.flatMap((def) => {
  const Component = ROUTE_COMPONENTS[def.id]
  return SUPPORTED_LOCALES.map((locale) => ({
    path: routePattern(def, locale),
    element: <Component />,
  }))
})

// Client-side fallback for unknown URLs (not prerendered).
const routes: RouteObject[] = [
  { path: '/', element: <Root />, children: [...pages, { path: '*', element: <NotFound /> }] },
]

export const createRoot = ViteReactSSG({ routes })
