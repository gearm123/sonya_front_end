import { PHOTOS, type PhotoName } from '../content/photos'

/** Responsive <picture> (AVIF, WebP) from public/photos. Pass priority only for above-the-fold images. */
export default function Photo({
  name,
  alt,
  sizes,
  className = '',
  priority = false,
}: {
  name: PhotoName
  alt: string
  sizes: string
  className?: string
  priority?: boolean
}) {
  const p = PHOTOS[name]
  const set = (ext: string) => `/photos/${p.base}-800.${ext} ${p.w[0]}w, /photos/${p.base}-1600.${ext} ${p.w[1]}w`
  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img
        src={`/photos/${p.base}-800.webp`}
        alt={alt}
        width={p.w[0]}
        height={Math.round((p.w[0] * p.ratio[1]) / p.ratio[0])}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={className}
      />
    </picture>
  )
}
