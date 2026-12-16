const srcSet = (ext: string) => `/photos/office-800.${ext} 800w, /photos/office-1600.${ext} 1600w`
// From md up this deliberately asks for the large file, so the photo stays crisp on any screen.
const SIZES = '(min-width: 768px) 1600px, 100vw'

/** Office photo: 16:9 strip on mobile, 4:3 from md up. */
export default function OfficePhoto({ alt }: { alt: string }) {
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={srcSet('avif')} sizes={SIZES} />
      <source type="image/webp" srcSet={srcSet('webp')} sizes={SIZES} />
      <img
        src="/photos/office-1600.webp"
        alt={alt}
        width={1600}
        height={1200}
        loading="lazy"
        className="aspect-video max-h-[200px] w-full rounded-2xl object-cover object-[center_75%] shadow-[0_8px_30px_rgba(1,35,80,0.08)] md:aspect-[4/3] md:max-h-none md:object-center"
      />
    </picture>
  )
}
