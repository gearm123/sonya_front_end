import Logo from './Logo'
import Photo from './Photo'
import { siteInfo } from '../content/siteInfo'

/**
 * Portrait of Sonia. TODO(real-data): set siteInfo.sonjaPhoto to her photo; every use picks it up.
 * Until then it shows a warm table photo (no faces). `avatar` is the small round version with the logo.
 */
export default function SoniaPortrait({
  alt,
  className = '',
  logoClass = 'w-[78%]',
  avatar = false,
}: {
  alt?: string
  className?: string
  logoClass?: string
  avatar?: boolean
}) {
  if (avatar) {
    return (
      <div aria-hidden="true" className={`flex items-center justify-center rounded-full bg-white ring-1 ring-gold/40 ${className}`}>
        <Logo variant="full" className={`h-auto ${logoClass}`} />
      </div>
    )
  }
  return (
    <div className={`overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gold/40 ${className}`}>
      {siteInfo.sonjaPhoto ? (
        <img src={siteInfo.sonjaPhoto} alt={alt ?? ''} className="size-full object-cover" />
      ) : (
        <Photo name="about-table" alt={alt ?? ''} sizes="(min-width: 768px) 320px, 90vw" className="size-full object-cover" />
      )}
    </div>
  )
}
