import { Check, FileText } from 'lucide-react'
import { useRef } from 'react'
import { PAPERLESS } from '../content/paperless'
import { useLanguage } from '../context/LanguageContext'
import { drift, useMotion } from './useMotion'
import WhatsAppIcon from './WhatsAppIcon'

// One loop: the intro (2.9s), a 3s hold, a 400ms fade out, then a short blank before the replay.
const FADE_START = 5900
const CYCLE = 6400

function animateChat(root: HTMLElement) {
  const hidden = { opacity: 0, transform: 'translateY(10px)' }
  const shown = { opacity: 1, transform: 'none' }
  const pops = [...root.querySelectorAll<HTMLElement>('[data-pop]')].map((el) => {
    const start = Number(el.dataset.pop)
    return el.animate(
      [
        { ...hidden, offset: 0 },
        { ...hidden, offset: start / CYCLE, easing: 'ease-out' },
        { ...shown, offset: (start + 400) / CYCLE },
        { ...shown, offset: FADE_START / CYCLE },
        { opacity: 0, transform: 'none', offset: (FADE_START + 400) / CYCLE },
        { ...hidden, offset: 1 },
      ],
      { duration: CYCLE, iterations: Infinity },
    )
  })
  return [...pops, ...[...root.querySelectorAll('[data-float]')].map((el, i) => drift(el, 6000, i * 700))]
}

const card = 'rounded-[20px] bg-white shadow-[0_8px_24px_rgba(1,35,80,0.16)]'

/**
 * Looping "send your documents" chat. The markup is the final state, so it is complete in the
 * prerendered HTML and stays static with prefers-reduced-motion.
 */
export default function ChatIllustration() {
  const { locale } = useLanguage()
  const c = PAPERLESS[locale].chat
  const ref = useRef<HTMLDivElement>(null)
  useMotion(ref, animateChat, locale)

  return (
    <div ref={ref} role="img" aria-label={c.aria} className="@container isolate mx-auto w-full max-w-[360px] md:max-w-none">
      <div aria-hidden="true" className="relative w-full py-[1.2em] text-[clamp(12px,2.7cqw,15px)] leading-snug md:py-[1.6em]">
        {/* Soft gold glow behind the phone. */}
        <span className="absolute inset-x-[18%] inset-y-[8%] -z-10 rounded-full bg-gold/30 blur-3xl" />
        {/* Phone */}
        <div className="mx-auto flex w-[70%] flex-col md:w-[62%] rounded-[2em] border-[0.45em] border-navy bg-cream shadow-[0_12px_32px_rgba(1,35,80,0.14)]">
          <div className="flex items-center gap-[0.5em] rounded-t-[1.5em] border-b border-navy/10 bg-white px-[0.8em] py-[0.6em]">
            <span className="h-[1.6em] w-[4.4em] shrink-0 bg-[url(/brand/logo-mark.webp)] bg-contain bg-center bg-no-repeat" />
            <span className="min-w-0 text-[0.85em]">
              <span className="block font-bold text-navy">{c.name}</span>
              <span className="block text-ink/70">{c.role}</span>
            </span>
          </div>
          <div className="flex flex-col gap-[0.5em] px-[0.7em] pb-[1.4em] pt-[0.6em]">
            <span className="mb-[0.2em] self-center rounded-full bg-navy/8 px-[0.8em] py-[0.15em] text-[0.8em] font-medium text-ink/70">{c.today}</span>
            {c.files.map((file, i) => (
              <span key={file} data-pop={i * 400} className="flex max-w-[92%] items-center gap-[0.5em] self-end rounded-[1em] rounded-ee-sm bg-navy px-[0.8em] py-[0.45em] text-white">
                <FileText className="size-[1.2em] shrink-0 text-gold" />
                <span className="font-medium">{file}</span>
                <span className="shrink-0 text-white/70"><WhatsAppIcon size={12} /></span>
              </span>
            ))}
            <span data-pop={1400} className="max-w-[92%] self-start rounded-[1em] rounded-es-sm border border-navy/10 bg-white px-[0.8em] py-[0.45em] text-ink">
              {c.reply}
            </span>
          </div>
        </div>

        {/* Floating cards */}
        <div data-float className="absolute bottom-[4%] end-0 md:bottom-[6%]">
          <div data-pop={2100} className={`flex items-center gap-[0.5em] px-[0.9em] py-[0.7em] font-bold text-navy ${card}`}>
            {c.received}
            <span className="flex size-[1.5em] shrink-0 items-center justify-center rounded-full bg-[#0e7466] text-white">
              <Check className="size-[1em]" strokeWidth={3} />
            </span>
          </div>
        </div>
        <div data-float className="absolute start-[5%] top-[34%] max-[399px]:hidden">
          <div dir="ltr" data-pop={2500} className={`flex h-[5em] items-end gap-[0.45em] p-[0.9em] ${card}`}>
            {['h-[40%]', 'h-[68%]', 'h-full'].map((h) => (
              <span key={h} className={`w-[0.8em] rounded-t-sm bg-gold ${h}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
