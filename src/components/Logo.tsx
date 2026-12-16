import { useLanguage } from '../context/LanguageContext'

const ALT = { he: 'לוגו בלקינד אטיאס, רואת חשבון', en: 'Balkind Atias CPA logo', ru: 'Логотип Balkind Atias CPA' } as const

/** Intrinsic sizes of the files made by scripts/generate-brand-assets.mjs. */
const FILES = {
  mark: { src: '/brand/logo-mark', width: 737, height: 256 },
  full: { src: '/brand/logo-full', width: 800, height: 450 },
} as const

export default function Logo({ variant, className }: { variant: keyof typeof FILES; className?: string }) {
  const { locale } = useLanguage()
  const { src, width, height } = FILES[variant]
  return (
    <picture className="contents">
      <source srcSet={`${src}.webp`} type="image/webp" />
      <img src={`${src}.png`} alt={ALT[locale]} width={width} height={height} className={className} />
    </picture>
  )
}
