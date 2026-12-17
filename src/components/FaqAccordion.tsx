import { ChevronDown } from 'lucide-react'
import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import type { ServiceFaq } from '../content/services'

export type AccordionFaq = ServiceFaq & { link?: { to: string; label: string } }

/** Answers stay in the HTML when collapsed (hidden attribute), so they are crawlable. */
export default function FaqAccordion({ faqs }: { faqs: AccordionFaq[] }) {
  const baseId = useId()
  const [open, setOpen] = useState<number | null>(null)
  return (
    <div className="divide-y divide-navy/10 rounded-[20px] border border-navy/10 bg-white">
      {faqs.map((faq, i) => {
        const isOpen = open === i
        const buttonId = `${baseId}-q${i}`
        const panelId = `${baseId}-a${i}`
        return (
          <div key={i}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 p-5 text-start font-medium text-navy focus-visible:outline-2 focus-visible:outline-gold"
              >
                {faq.q}
                <ChevronDown
                  className={`shrink-0 text-gold transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen} className="px-5 pb-5 text-ink/80">
              <p>{faq.a}</p>
              {faq.link && (
                <p className="mt-3">
                  <Link className="font-medium text-navy underline hover:text-gold-dark" to={faq.link.to}>{faq.link.label}</Link>
                </p>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
