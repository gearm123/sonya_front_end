/** Optimized Home photos in public/photos (see CREDITS.md). Widths are the real pixel widths of each file. */
export const PHOTOS = {
  freelancer: { base: 'freelancer-cafe', w: [800, 1600], ratio: [4, 3] },
  business: { base: 'business-owner', w: [800, 1500], ratio: [4, 3] },
  family: { base: 'couple-home', w: [800, 1500], ratio: [4, 3] },
  consultation: { base: 'consultation', w: [800, 832], ratio: [4, 5] },
  cta: { base: 'cta-owner', w: [800, 1600], ratio: [3, 2] },
} as const

export type PhotoName = keyof typeof PHOTOS
