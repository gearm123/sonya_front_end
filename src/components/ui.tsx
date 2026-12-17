import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-4 md:px-6 ${className}`}>{children}</div>
}

/** Small label above a section heading. */
export function Pill({ children, onNavy = false }: { children: ReactNode; onNavy?: boolean }) {
  return (
    <p className={`mb-3 inline-block rounded-full px-3 py-1 text-[13px] font-medium uppercase tracking-wide ${onNavy ? 'bg-gold/15 text-gold' : 'bg-gold/12 text-gold-dark'}`}>
      {children}
    </p>
  )
}

export function Section({
  label,
  title,
  subtitle,
  tone = 'white',
  tight = false,
  large = false,
  children,
}: {
  /** Pill above the heading; it replaces the gold underline. */
  label?: string
  title: string
  subtitle?: string
  tone?: 'white' | 'offwhite' | 'cream' | 'navy'
  /** Smaller bottom padding, for a section followed directly by the closing CTA. */
  tight?: boolean
  /** Bigger heading and body text (Home). */
  large?: boolean
  children: ReactNode
}) {
  return (
    <section className={`pt-16 md:pt-24 ${tight ? 'pb-8 md:pb-12' : 'pb-16 md:pb-24'} ${{ white: 'bg-white', offwhite: 'bg-offwhite', cream: 'bg-cream', navy: 'bg-navy' }[tone]}`}>
      <Container>
        {label && <div><Pill>{label}</Pill></div>}
        <h2 className={`font-bold ${large ? 'text-3xl md:text-[40px] md:leading-tight' : tone === 'navy' ? 'text-3xl md:text-4xl' : 'text-2xl md:text-3xl'} ${tone === 'navy' ? 'text-white' : 'text-navy'}`}>{title}</h2>
        {tone !== 'navy' && !label && <span className="mt-3 block h-0.5 w-14 bg-gold" aria-hidden="true" />}
        {subtitle && <p className={`mt-4 max-w-2xl text-ink/80 ${large ? 'text-[17px]' : ''}`}>{subtitle}</p>}
        <div className={tone === 'navy' ? 'mt-14' : 'mt-10'}>{children}</div>
      </Container>
    </section>
  )
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold'
const variants = {
  gold: 'bg-gold text-navy hover:brightness-95',
  outline: 'border border-navy/30 bg-transparent text-navy hover:border-navy hover:bg-navy/5',
  outlineLight: 'border border-white/40 text-white hover:bg-white/10',
}

export function LinkButton({
  to,
  href,
  external,
  variant,
  children,
}: {
  to?: string
  href?: string
  external?: boolean
  variant: keyof typeof variants
  children: ReactNode
}) {
  const cls = `${base} ${variants[variant]}`
  if (to) return <Link to={to} className={cls}>{children}</Link>
  return (
    <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </a>
  )
}

export const cardCls =
  'rounded-2xl border border-navy/10 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:shadow-lg'
