import type { ReactNode } from 'react'
import { Container } from './ui'

export default function PageHeader({ h1, intro }: { h1: string; intro?: ReactNode }) {
  return (
    <section className="bg-offwhite py-12 md:py-16">
      <Container>
        <h1 className="max-w-3xl text-3xl font-bold leading-tight text-navy md:text-4xl">{h1}</h1>
        <span className="mt-5 block h-0.5 w-14 bg-gold" aria-hidden="true" />
        {intro && <p className="mt-5 max-w-3xl text-lg text-ink/80">{intro}</p>}
      </Container>
    </section>
  )
}
