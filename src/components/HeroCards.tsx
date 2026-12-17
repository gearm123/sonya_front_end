import { Check } from 'lucide-react'
import { useRef, type ReactNode } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { drift, useMotion } from './useMotion'
import WhatsAppIcon from './WhatsAppIcon'

const TEXT = {
  he: { report: 'דוח שנתי · בטיפול', payslips: 'תלושי שכר · נשלחו', documents: 'מסמכים חדשים התקבלו' },
  en: { report: 'Annual report · In progress', payslips: 'Payslips · Sent', documents: 'New documents received' },
  ru: { report: 'Годовой отчёт · В работе', payslips: 'Расчётные листки · Отправлены', documents: 'Получены новые документы' },
} as const

/** Pop in one after another, then drift, each card on its own rhythm. */
function animateCards(root: HTMLElement) {
  return [...root.querySelectorAll('[data-card]')].flatMap((card, i) => {
    const delay = i * 300
    return [
      card.firstElementChild!.animate(
        [{ opacity: 0, transform: 'scale(0.9)' }, { opacity: 1, transform: 'none' }],
        { duration: 400, delay, easing: 'ease-out', fill: 'both' },
      ),
      drift(card, 5000 + i * 1000, delay + 400 + i * 500),
    ]
  })
}

function Card({ position, children }: { position: string; children: ReactNode }) {
  return (
    <div data-card className={`absolute ${position}`}>
      <div className="rounded-[20px] bg-white px-3.5 py-2.5 text-sm font-medium text-navy shadow-[0_8px_24px_rgba(1,35,80,0.16)]">
        {children}
      </div>
    </div>
  )
}

/** Decorative status cards floating over the corners of the hero logo card. */
export default function HeroCards() {
  const { locale } = useLanguage()
  const t = TEXT[locale]
  const ref = useRef<HTMLDivElement>(null)
  useMotion(ref, animateCards, locale)

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0">
      <Card position="-right-6 top-6 hidden md:block">
        <p>{t.report}</p>
        <span className="mt-2 block h-1.5 w-full overflow-hidden rounded-full bg-navy/10">
          <span className="block h-full w-3/5 rounded-full bg-gold" />
        </span>
      </Card>
      <Card position="-right-3 -bottom-4 md:-right-6 md:bottom-20">
        <p className="flex items-center gap-2">
          {t.payslips}
          <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#0e7466] text-white">
            <Check size={13} strokeWidth={3} />
          </span>
        </p>
      </Card>
      <Card position="-left-4 -bottom-5 hidden md:block">
        <p className="flex items-center gap-2">
          <span className="relative me-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-[#0e7466] text-white">
            <WhatsAppIcon size={16} />
            <span className="absolute -end-1.5 -top-1.5 flex size-4 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-navy">3</span>
          </span>
          {t.documents}
        </p>
      </Card>
    </div>
  )
}

/** The "payslips sent" card alone, floating over the corner of its parent (which must be relative). */
export function PayslipsCard({ position }: { position: string }) {
  const { locale } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)
  useMotion(ref, animateCards, locale)
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0">
      <Card position={position}>
        <p className="flex items-center gap-2">
          {TEXT[locale].payslips}
          <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#0e7466] text-white">
            <Check size={13} strokeWidth={3} />
          </span>
        </p>
      </Card>
    </div>
  )
}
