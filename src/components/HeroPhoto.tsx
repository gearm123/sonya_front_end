const srcSet = (ext: string) => `/photos/hero-600.${ext} 600w, /photos/hero-1200.${ext} 1200w`
const SIZES = '(min-width: 768px) 40vw, 100vw'

/** Hero photo on a thin gold offset frame: 16:9 strip on mobile, 4:3 from md up. */
export default function HeroPhoto({ alt }: { alt: string }) {
  return (
    <div className="relative me-3 mb-3 w-auto">
      <span className="absolute start-3 top-3 -end-3 -bottom-3 rounded-2xl border border-gold" aria-hidden="true" />
      <picture className="contents">
        <source type="image/avif" srcSet={srcSet('avif')} sizes={SIZES} />
        <source type="image/webp" srcSet={srcSet('webp')} sizes={SIZES} />
        <img
          src="/photos/hero-1200.webp"
          alt={alt}
          width={1200}
          height={900}
          fetchPriority="high"
          className="relative aspect-video max-h-[200px] w-full rounded-2xl object-cover object-[center_75%] shadow-xl md:aspect-[4/3] md:object-center md:max-h-none"
        />
      </picture>
    </div>
  )
}
