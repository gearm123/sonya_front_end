import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-4 md:px-6 ${className}`}>{children}</div>
}

export function Section({
  title,
  subtitle,
  tone = 'white',
  children,
}: {
  title: string
  subtitle?: string
  tone?: 'white' | 'offwhite' | 'navy'
  children: ReactNode
}) {
  return (
    <section className={`py-16 md:py-20 ${{ white: 'bg-white', offwhite: 'bg-offwhite', navy: 'bg-navy' }[tone]}`}>
      <Container>
        <h2 className={`font-bold ${tone === 'navy' ? 'text-3xl text-white md:text-4xl' : 'text-2xl text-navy md:text-3xl'}`}>{title}</h2>
        {tone !== 'navy' && <span className="mt-3 block h-0.5 w-14 bg-gold" aria-hidden="true" />}
        {subtitle && <p className="mt-4 max-w-2xl text-ink/80">{subtitle}</p>}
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
  'rounded-xl border border-navy/10 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:shadow-lg'
