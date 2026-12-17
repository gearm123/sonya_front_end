import Logo from './Logo'

/** Portrait of Sonia. TODO(real-data): swap the logo card for her photo; every use picks it up. */
export default function SoniaPortrait({ alt, className = '' }: { alt: string; className?: string }) {
  return (
    <div role="img" aria-label={alt} className={`flex items-center justify-center rounded-2xl bg-white shadow-xl ring-1 ring-gold/40 ${className}`}>
      <Logo variant="full" className="h-auto w-[55%] md:w-[80%]" />
    </div>
  )
}
