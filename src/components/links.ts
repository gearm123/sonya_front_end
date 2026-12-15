import { siteInfo } from '../content/siteInfo'

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`

export const whatsappHref = (message: string) =>
  `https://wa.me/${siteInfo.phones.whatsapp}?text=${encodeURIComponent(message)}`

// The Hebrew address geocodes most reliably, so map links always use it.
const mapQuery = () => encodeURIComponent(siteInfo.address.he)
export const googleMapsHref = () =>
  `https://www.google.com/maps/search/?api=1&query=${mapQuery()}`
export const wazeHref = () => `https://waze.com/ul?q=${mapQuery()}&navigate=yes`

