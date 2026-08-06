export const FONT_SIZES = [12, 14, 16, 18, 20, 24, 28, 32, 36, 48] as const

export type FontSizePx = (typeof FONT_SIZES)[number]

export const DEFAULT_FONT_SIZE: FontSizePx = 16

export function parseFontSize(value: unknown): FontSizePx {
  if (typeof value !== 'string' && typeof value !== 'number') return DEFAULT_FONT_SIZE
  const n = typeof value === 'number' ? value : Number.parseInt(value, 10)
  if (!Number.isFinite(n)) return DEFAULT_FONT_SIZE
  const match = FONT_SIZES.find((s) => s === n)
  return match ?? DEFAULT_FONT_SIZE
}

export function toFontSizeCss(size: FontSizePx): string {
  return `${size}px`
}
