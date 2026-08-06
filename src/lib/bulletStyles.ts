export type BulletStyleId =
  | 'disc'
  | 'circle'
  | 'square'
  | 'dash'
  | 'arrow'
  | 'check'
  | 'star'
  | 'diamond'

export interface BulletStyle {
  id: BulletStyleId
  label: string
  /** Character shown in the menu / toolbar preview */
  glyph: string
}

export const BULLET_STYLES: BulletStyle[] = [
  { id: 'disc', label: 'Filled', glyph: '●' },
  { id: 'circle', label: 'Hollow', glyph: '○' },
  { id: 'square', label: 'Square', glyph: '■' },
  { id: 'dash', label: 'Dash', glyph: '–' },
  { id: 'arrow', label: 'Arrow', glyph: '→' },
  { id: 'check', label: 'Check', glyph: '✓' },
  { id: 'star', label: 'Star', glyph: '★' },
  { id: 'diamond', label: 'Diamond', glyph: '◆' },
]

export const DEFAULT_BULLET_STYLE: BulletStyleId = 'disc'

const STORAGE_KEY = 'gu3notes.defaultBulletStyle'

export function isBulletStyleId(value: string): value is BulletStyleId {
  return BULLET_STYLES.some((s) => s.id === value)
}

export function getBulletStyle(id: string | null | undefined): BulletStyle {
  if (id && isBulletStyleId(id)) {
    return BULLET_STYLES.find((s) => s.id === id)!
  }
  return BULLET_STYLES.find((s) => s.id === DEFAULT_BULLET_STYLE)!
}

export function getDefaultBulletStyle(): BulletStyleId {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw && isBulletStyleId(raw)) return raw
  } catch {
    /* ignore */
  }
  return DEFAULT_BULLET_STYLE
}

export function setDefaultBulletStyle(id: BulletStyleId): void {
  try {
    localStorage.setItem(STORAGE_KEY, id)
  } catch {
    /* ignore */
  }
}
