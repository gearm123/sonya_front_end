/** Optimized photos in public/photos (see CREDITS.md). Widths are the real pixel widths of each file. */
export interface PhotoDef {
  base: string
  w: readonly [number, number]
  ratio: readonly [number, number]
}

const HOME = {
  freelancer: { base: 'freelancer-cafe', w: [800, 1600], ratio: [4, 3] },
  business: { base: 'business-owner', w: [800, 1500], ratio: [4, 3] },
  family: { base: 'couple-home', w: [800, 1600], ratio: [4, 3] },
  consultation: { base: 'consultation', w: [800, 832], ratio: [4, 5] },
  cta: { base: 'cta-owner', w: [800, 1600], ratio: [3, 2] },
  'hero-owner': { base: 'hero-owner', w: [800, 1066], ratio: [4, 5] },
  'hero-owner-43': { base: 'hero-owner-43', w: [800, 1600], ratio: [4, 3] },
  'about-table': { base: 'about-table', w: [800, 1066], ratio: [4, 5] },
  'contact-office': { base: 'contact-office', w: [800, 1600], ratio: [4, 3] },
  'book-table': { base: 'book-table', w: [800, 1600], ratio: [4, 3] },
} as const satisfies Record<string, PhotoDef>

/** Each banner has a 16:9 file (mobile, card thumbnails) and a 21:9 "-wide" file (desktop). */
export const BANNERS = [
  'svc-bookkeeping',
  'svc-payroll',
  'svc-tax-refunds',
  'svc-annual-reports',
  'svc-financial-audit',
  'svc-internal-audit',
  'svc-business-consulting',
  'area-sea',
  'area-street',
] as const
export type BannerName = (typeof BANNERS)[number]

export type PhotoName = keyof typeof HOME | BannerName | `${BannerName}-wide`

export const PHOTOS = {
  ...HOME,
  ...Object.fromEntries(
    BANNERS.flatMap((b) => [
      [b, { base: b, w: [800, 1600], ratio: [16, 9] }],
      [`${b}-wide`, { base: `${b}-wide`, w: [800, 1600], ratio: [21, 9] }],
    ]),
  ),
} as Record<PhotoName, PhotoDef>
