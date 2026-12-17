import { useLanguage } from '../context/LanguageContext'
import WhatsAppIcon from './WhatsAppIcon'
import { whatsappHref } from './links'

/** Desktop only. `end-6` = left in Hebrew (RTL), right in English/Russian. */
export default function WhatsAppButton() {
  const { t } = useLanguage()
  return (
    <a
      href={whatsappHref(t.whatsapp.message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsapp.aria}
      className="fixed bottom-6 left-6 z-40 hidden size-14 items-center justify-center rounded-full bg-[#0e7466] text-white shadow-lg hover:brightness-95 md:flex"
    >
      <WhatsAppIcon />
    </a>
  )
}
