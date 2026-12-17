import Logo from './Logo'

/**
 * Portrait of Sonia. TODO(real-data): swap the logo card for her photo; every use picks it up.
 * Without `alt` it is decorative (e.g. the small avatar next to her name).
 */
export default function SoniaPortrait({ alt, className = '', logoClass = 'w-[55%] md:w-[80%]' }: { alt?: string; className?: string; logoClass?: string }) {
  return (
    <div
      {...(alt ? { role: 'img', 'aria-label': alt } : { 'aria-hidden': true })}
      className={`flex items-center justify-center rounded-2xl bg-white shadow-xl ring-1 ring-gold/40 ${className}`}
    >
      <Logo variant="full" className={`h-auto ${logoClass}`} />
    </div>
  )
}
