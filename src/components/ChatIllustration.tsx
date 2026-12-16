import { Check, FileText } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { PAPERLESS } from '../content/paperless'
import { useLanguage } from '../context/LanguageContext'
import WhatsAppIcon from './WhatsAppIcon'

/** Delay of each step of the intro, read by the .chat-pop rules in index.css. */
const at = (seconds: number) => ({ '--d': `${seconds}s` }) as CSSProperties

const card = 'rounded-xl bg-white shadow-[0_8px_24px_rgba(1,35,80,0.16)]'

/**
 * Animated "send your documents" chat. The markup is the final state, so it is complete in the
 * prerendered HTML; the intro only plays once the script sees it scroll into view.
 */
export default function ChatIllustration() {
  const { locale } = useLanguage()
  const c = PAPERLESS[locale].chat
  const ref = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<'waiting' | 'play'>()

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.35) {
          setState('play')
          observer.disconnect()
        } else if (!entry.isIntersecting) setState('waiting')
      },
      { threshold: [0, 0.35] },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} role="img" aria-label={c.aria} data-state={state} className="chat-anim @container mx-auto h-[260px] w-full max-w-[360px] md:aspect-[4/3] md:h-auto md:max-w-none">
      <div aria-hidden="true" className="relative h-full w-full text-[clamp(12px,2.7cqw,15px)] leading-snug">
        {/* Phone */}
        <div className="mx-auto flex h-full w-[70%] flex-col md:w-[62%] rounded-[2em] border-[0.45em] border-navy bg-offwhite shadow-[0_12px_32px_rgba(1,35,80,0.14)]">
          <div className="flex items-center gap-[0.5em] rounded-t-[1.5em] border-b border-navy/10 bg-white px-[0.8em] py-[0.6em]">
            <span className="h-[1.6em] w-[4.4em] shrink-0 bg-[url(/brand/logo-mark.webp)] bg-contain bg-center bg-no-repeat" />
            <span className="min-w-0 text-[0.85em]">
              <span className="block font-bold text-navy">{c.name}</span>
              <span className="block text-ink/70">{c.role}</span>
            </span>
          </div>
          <div className="flex flex-1 flex-col gap-[0.5em] px-[0.7em] py-[0.7em] md:justify-center">
            {c.files.map((file, i) => (
              <span key={file} style={at(i * 0.4)} className="chat-pop flex max-w-[92%] items-center gap-[0.5em] self-end rounded-[1em] rounded-ee-sm bg-navy px-[0.8em] py-[0.45em] text-white">
                <FileText className="size-[1.2em] shrink-0 text-gold" />
                <span className="font-medium">{file}</span>
                <span className="shrink-0 text-white/70"><WhatsAppIcon size={12} /></span>
              </span>
            ))}
            <span style={at(1.4)} className="chat-pop max-w-[92%] self-start rounded-[1em] rounded-es-sm border border-navy/10 bg-white px-[0.8em] py-[0.45em] text-ink">
              {c.reply}
            </span>
          </div>
        </div>

        {/* Floating cards */}
        <div style={at(2.1)} className="chat-float absolute bottom-[4%] end-0 md:bottom-[6%]">
          <div style={at(2.1)} className={`chat-pop flex items-center gap-[0.5em] px-[0.9em] py-[0.7em] font-bold text-navy ${card}`}>
            {c.received}
            <span className="flex size-[1.5em] shrink-0 items-center justify-center rounded-full bg-[#0e7466] text-white">
              <Check className="size-[1em]" strokeWidth={3} />
            </span>
          </div>
        </div>
        <div style={at(2.5)} className="chat-float absolute start-[5%] top-[34%] max-[399px]:hidden">
          <div dir="ltr" style={at(2.5)} className={`chat-pop flex h-[5em] items-end gap-[0.45em] p-[0.9em] ${card}`}>
            {['h-[40%]', 'h-[68%]', 'h-full'].map((h) => (
              <span key={h} className={`w-[0.8em] rounded-t-sm bg-gold ${h}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
