import { PHOTOS, type PhotoName } from '../content/photos'

/** Responsive <picture> (AVIF, WebP) from public/photos. Pass priority only for above-the-fold images. */
export default function Photo({
  name,
  alt,
  sizes,
  className = '',
  priority = false,
  mobile,
}: {
  name: PhotoName
  alt: string
  sizes: string
  className?: string
  priority?: boolean
  /** Different file used below the md breakpoint. */
  mobile?: PhotoName
}) {
  const p = PHOTOS[name]
  const setOf = (d: (typeof PHOTOS)[PhotoName], ext: string) => `/photos/${d.base}-800.${ext} ${d.w[0]}w, /photos/${d.base}-1600.${ext} ${d.w[1]}w`
  const set = (ext: string) => setOf(p, ext)
  const m = mobile ? PHOTOS[mobile] : undefined
  return (
    <picture className="contents">
      {m && <source media="(max-width: 767px)" type="image/avif" srcSet={setOf(m, 'avif')} sizes={sizes} />}
      {m && <source media="(max-width: 767px)" type="image/webp" srcSet={setOf(m, 'webp')} sizes={sizes} />}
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
