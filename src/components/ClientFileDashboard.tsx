import { Check, FileCheck, FileText, Search, Wallet, CalendarCheck } from 'lucide-react'
import { useRef, type ReactNode } from 'react'
import { useLanguage } from '../context/LanguageContext'
import Logo from './Logo'
import { drift, useMotion } from './useMotion'

const TEXT = {
  he: {
    aria: 'מעקב אחר התיק החשבונאי שלכם',
    title: 'התיק שלכם',
    pill: 'מעודכן',
    vat: 'מע"מ ודיווחים שוטפים',
    vatDone: 'הוגש',
    payroll: 'תלושי שכר',
    payrollDone: 'נשלחו',
    annual: 'דוח שנתי',
    annualState: 'בטיפול',
    refund: 'בדיקת החזר מס',
    refundState: 'בבדיקה',
    docs: 'מסמכים שהתקבלו החודש',
    meeting: 'הפגישה הבאה נקבעה',
  },
  en: {
    aria: 'Tracking your accounting file',
    title: 'Your file',
    pill: 'Up to date',
    vat: 'VAT and regular reports',
    vatDone: 'Filed',
    payroll: 'Payslips',
    payrollDone: 'Sent',
    annual: 'Annual report',
    annualState: 'In progress',
    refund: 'Tax refund check',
    refundState: 'Reviewing',
    docs: 'Documents received this month',
    meeting: 'Next meeting scheduled',
  },
  ru: {
    aria: 'Отслеживание вашего бухгалтерского дела',
    title: 'Ваше дело',
    pill: 'Актуально',
    vat: 'НДС и текущая отчётность',
    vatDone: 'Подано',
    payroll: 'Расчётные листки',
    payrollDone: 'Отправлены',
    annual: 'Годовой отчёт',
    annualState: 'В работе',
    refund: 'Проверка возврата налога',
    refundState: 'Проверяется',
    docs: 'Документов получено в этом месяце',
    meeting: 'Следующая встреча назначена',
  },
} as const

// One loop: intro (~3.6s), a 3s hold, a 400ms fade out and a short blank before the replay.
const FADE_START = 6600
const CYCLE = 7300
const OFFSET = (ms: number) => Math.min(ms / CYCLE, 0.999)

function animateFile(root: HTMLElement) {
  const q = (sel: string) => [...root.querySelectorAll<HTMLElement>(sel)]
  const hidden = { opacity: 0, transform: 'translateY(10px)' }
  const shown = { opacity: 1, transform: 'none' }
  const loop = { duration: CYCLE, iterations: Infinity }

  // Rows and cards: fade/slide in at data-pop ms, hold, fade out together.
  const pops = q('[data-pop]').map((el) => {
    const s = Number(el.dataset.pop)
    return el.animate(
      [
        { ...hidden, offset: 0 },
        { ...hidden, offset: OFFSET(s), easing: 'ease-out' },
        { ...shown, offset: OFFSET(s + 450) },
        { ...shown, offset: OFFSET(FADE_START) },
        { opacity: 0, transform: 'none', offset: OFFSET(FADE_START + 400) },
        { ...hidden, offset: 1 },
      ],
      loop,
    )
  })

  // Status ticks: invisible, then a small pop.
  const ticks = q('[data-tick]').map((el) => {
    const s = Number(el.dataset.tick)
    return el.animate(
      [
        { opacity: 0, transform: 'scale(0.4)', offset: 0 },
        { opacity: 0, transform: 'scale(0.4)', offset: OFFSET(s), easing: 'ease-out' },
        { opacity: 1, transform: 'scale(1.2)', offset: OFFSET(s + 180) },
        { opacity: 1, transform: 'scale(1)', offset: OFFSET(s + 320) },
        { opacity: 1, transform: 'scale(1)', offset: 1 },
      ],
      loop,
    )
  })

  // Progress bar and chart bars grow from their base.
  const grow = (prop: 'width' | 'height') =>
    q(`[data-grow-${prop}]`).map((el) => {
      const s = Number(el.dataset[prop === 'width' ? 'growWidth' : 'growHeight'])
      const final = prop === 'width' ? el.style.width : el.style.height
      return el.animate(
        [
          { [prop]: '0%', offset: 0 },
          { [prop]: '0%', offset: OFFSET(s), easing: 'cubic-bezier(.3,.7,.3,1)' },
          { [prop]: final, offset: OFFSET(s + 900) },
          { [prop]: final, offset: 1 },
        ],
        loop,
      )
    })

  const pulses = q('[data-pulse]').map((el) =>
    el.animate(
      [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0.35, transform: 'scale(0.7)' }, { opacity: 1, transform: 'scale(1)' }],
      { duration: 1400, iterations: Infinity, easing: 'ease-in-out' },
    ),
  )

  const drifts = q('[data-float]').map((el, i) => drift(el, 5000 + i * 1200, i * 600))
  return [...pops, ...ticks, ...grow('width'), ...grow('height'), ...pulses, ...drifts]
}

const shadow = 'shadow-[0_8px_24px_rgba(1,35,80,0.16)]'

function Row({ at, icon, label, children }: { at: number; icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li data-pop={at} className="flex items-center gap-3 rounded-2xl bg-cream/70 px-3 py-2.5 md:py-3.5">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white text-gold-dark shadow-sm md:size-10">{icon}</span>
      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-medium leading-snug text-navy md:text-sm">{label}</p>
        {children}
      </div>
    </li>
  )
}

function Done({ at, text }: { at: number; text: string }) {
  return (
    <span className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-[#0e7466]">
      <span data-tick={at} className="flex size-4 items-center justify-center rounded-full bg-[#0e7466] text-white">
        <Check size={11} strokeWidth={3.5} />
      </span>
      {text}
    </span>
  )
}

/**
 * Looping "client file" dashboard. The markup is the final state, so the prerendered HTML and
 * prefers-reduced-motion show it complete and static.
 */
export default function ClientFileDashboard() {
  const { locale } = useLanguage()
  const t = TEXT[locale]
  const ref = useRef<HTMLDivElement>(null)
  useMotion(ref, animateFile, locale)

  return (
    <div ref={ref} role="img" aria-label={t.aria} className="relative mx-auto w-full max-w-[340px] md:max-w-[460px]">
      <div aria-hidden="true">
        {/* One soft gold glow behind the dashboard. */}
        <span className="pointer-events-none absolute -end-10 -top-10 -z-10 size-64 rounded-full bg-gold/30 blur-3xl md:size-80" />

        <div className="rounded-3xl bg-white p-4 shadow-[0_16px_48px_rgba(1,35,80,0.14)] ring-1 ring-navy/5 md:p-6">
          <div className="mb-3 flex items-center justify-between gap-3 md:mb-4">
            <div className="flex items-center gap-2.5">
              <Logo variant="mark" className="h-6 w-auto md:h-7" />
              <span className="text-base font-bold text-navy md:text-lg">{t.title}</span>
            </div>
            <span className="flex items-center gap-1.5 rounded-full bg-[#0e7466]/10 px-2.5 py-1 text-xs font-medium text-[#0e7466]">
              <span className="size-1.5 rounded-full bg-[#0e7466]" />
              {t.pill}
            </span>
          </div>

          <ul className="space-y-2 md:space-y-2.5">
            <Row at={300} icon={<FileCheck size={18} />} label={t.vat}>
              <Done at={1000} text={t.vatDone} />
            </Row>
            <Row at={900} icon={<Wallet size={18} />} label={t.payroll}>
              <Done at={1600} text={t.payrollDone} />
            </Row>
            <Row at={1500} icon={<FileText size={18} />} label={t.annual}>
              <div className="mt-1.5 flex items-center gap-2.5">
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-navy/10">
                  <span data-grow-width={2200} className="block h-full rounded-full bg-gold" style={{ width: '70%' }} />
                </span>
                <span className="text-xs font-medium text-gold-dark">{t.annualState}</span>
              </div>
            </Row>
            <Row at={2100} icon={<Search size={18} />} label={t.refund}>
              <span className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-navy/70">
                <span data-pulse className="size-2 rounded-full bg-gold" />
                {t.refundState}
              </span>
            </Row>
          </ul>
        </div>

        {/* Documents card: a mini chart of three rising gold bars, like the logo. */}
        <div data-float className="absolute -bottom-12 -start-1 md:-bottom-14 md:-start-10">
          <div data-pop={2800} className={`flex items-center gap-3 rounded-[20px] bg-white px-3.5 py-3 ${shadow}`}>
            <span className="flex h-9 items-end gap-1">
              {[40, 65, 100].map((h, i) => (
                <span key={h} data-grow-height={3100 + i * 200} className="w-2 rounded-sm bg-gold" style={{ height: `${h}%` }} />
              ))}
            </span>
            <p className="max-w-[7.5rem] text-xs font-medium leading-snug text-navy md:text-sm">{t.docs}</p>
          </div>
        </div>

        {/* Meeting card (desktop only). */}
        <div data-float className="absolute -end-8 -top-9 hidden md:block">
          <div data-pop={3400} className={`flex items-center gap-2.5 rounded-[20px] bg-white px-3.5 py-2.5 text-sm font-medium text-navy ${shadow}`}>
            <span className="flex size-8 items-center justify-center rounded-full bg-gold/15 text-gold-dark">
              <CalendarCheck size={17} />
            </span>
            {t.meeting}
            <Check size={16} strokeWidth={3} className="text-[#0e7466]" />
          </div>
        </div>
      </div>
    </div>
  )
}
