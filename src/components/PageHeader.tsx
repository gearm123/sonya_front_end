import type { ReactNode } from 'react'
import { Container } from './ui'

export default function PageHeader({
  h1,
  intro,
  photo,
  banner,
}: {
  h1: string
  intro?: ReactNode
  /** Photo beside the text on desktop; hidden on mobile so it doesn't push the content down. */
  photo?: ReactNode
  /** Wide photo under the intro, on every screen size. */
  banner?: ReactNode
}) {
  const text = (
    <div>
      <h1 className="max-w-3xl text-3xl font-bold leading-tight text-navy md:text-4xl">{h1}</h1>
      <span className="mt-5 block h-0.5 w-14 bg-gold" aria-hidden="true" />
      {intro && <p className="mt-5 max-w-3xl text-lg text-ink/80">{intro}</p>}
    </div>
  )
  return (
    <section className="bg-offwhite py-12 md:py-16">
      <Container>
        {photo ? (
          <div className="grid items-center gap-10 md:grid-cols-[1.3fr_1fr]">
            {text}
            <div className="hidden md:block">{photo}</div>
          </div>
        ) : (
          text
        )}
        {banner && <div className="mt-8 md:mt-10">{banner}</div>}
      </Container>
    </section>
  )
}
