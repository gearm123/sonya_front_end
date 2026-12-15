import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import Header from './Header'
import MobileContactBar from './MobileContactBar'
import ScrollToTop from './ScrollToTop'
import WhatsAppButton from './WhatsAppButton'

export default function Layout() {
  return (
    // pb-16 keeps the fixed mobile contact bar from covering content.
    <div className="flex min-h-dvh flex-col pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileContactBar />
    </div>
  )
}
