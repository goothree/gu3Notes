/** Common installed fonts across macOS, Windows, and Linux — filtered at runtime. */
const CANDIDATE_FONTS = [
  // Generics (always available)
  'system-ui',
  'sans-serif',
  'serif',
  'monospace',
  'cursive',
  'fantasy',
  // macOS / iOS
  'SF Pro Text',
  'SF Pro Display',
  'Helvetica Neue',
  'Helvetica',
  'Arial',
  'Arial Black',
  'Times New Roman',
  'Times',
  'Georgia',
  'Palatino',
  'Palatino Linotype',
  'Baskerville',
  'Didot',
  'American Typewriter',
  'Courier New',
  'Courier',
  'Menlo',
  'Monaco',
  'Apple Chancery',
  'Zapfino',
  'Optima',
  'Futura',
  'Gill Sans',
  'Avenir',
  'Avenir Next',
  'Verdana',
  'Tahoma',
  'Trebuchet MS',
  'Geneva',
  // Windows
  'Segoe UI',
  'Calibri',
  'Cambria',
  'Candara',
  'Consolas',
  'Constantia',
  'Corbel',
  'Franklin Gothic Medium',
  'Garamond',
  'Impact',
  'Lucida Console',
  'Lucida Sans Unicode',
  'Microsoft Sans Serif',
  'Book Antiqua',
  'Century Gothic',
  // Linux
  'Ubuntu',
  'Cantarell',
  'DejaVu Sans',
  'DejaVu Serif',
  'DejaVu Sans Mono',
  'Liberation Sans',
  'Liberation Serif',
  'Liberation Mono',
  'Noto Sans',
  'Noto Serif',
  'Noto Mono',
  'FreeSans',
  'FreeSerif',
  'FreeMono',
  'Roboto',
  'Oxygen',
  'Fira Sans',
  'Fira Code',
  'Source Code Pro',
] as const

const GENERIC = new Set(['system-ui', 'sans-serif', 'serif', 'monospace', 'cursive', 'fantasy'])

function fontAvailable(family: string): boolean {
  if (GENERIC.has(family)) return true

  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) return false

  const sample = 'mmmmmmmmmllliiwW@|1O0'
  const size = '72px'
  const baselines = ['monospace', 'sans-serif', 'serif'] as const

  const widthFor = (font: string) => {
    ctx.font = `${size} ${font}`
    return ctx.measureText(sample).width
  }

  const baseWidths = baselines.map((b) => widthFor(b))
  return baselines.some((base, i) => widthFor(`'${family}', ${base}`) !== baseWidths[i])
}

export interface SystemFont {
  family: string
  label: string
}

function labelFor(family: string): string {
  if (family === 'system-ui') return 'System UI'
  return family
}

let cached: SystemFont[] | null = null

/** Returns fonts installed on this device (plus CSS generics). */
export function getSystemFonts(): SystemFont[] {
  if (cached) return cached

  const seen = new Set<string>()
  const fonts: SystemFont[] = []

  for (const family of CANDIDATE_FONTS) {
    const key = family.toLowerCase()
    if (seen.has(key)) continue
    if (!fontAvailable(family)) continue
    seen.add(key)
    fonts.push({ family, label: labelFor(family) })
  }

  cached = fonts
  return fonts
}

export const DEFAULT_NOTE_FONT = 'system-ui'
